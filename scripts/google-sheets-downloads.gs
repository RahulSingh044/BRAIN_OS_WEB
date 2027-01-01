const SPREADSHEET_ID = "1qzodVG0e03yLhQsELYGkYhPDWa9-e3Wi2b2qkZ60vQE";
const DOWNLOADS_SHEET_NAME = "BrainOS Release Archive";

function doGet() {
  try {
    const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
    const sheet = spreadsheet.getSheetByName(DOWNLOADS_SHEET_NAME);
    if (!sheet) {
      return jsonResponse({ ok: false, error: `Sheet "${DOWNLOADS_SHEET_NAME}" was not found.` });
    }

    const dataRange = sheet.getDataRange();
    const values = dataRange.getDisplayValues();
    const rawValues = dataRange.getValues();
    const richTextValues = dataRange.getRichTextValues();
    const headers = values[0].map((header) => String(header).trim());
    const required = ["Platform", "Version", "Release Date", "Package", "Download"];
    if (required.some((header) => !headers.includes(header))) {
      return jsonResponse({ ok: false, error: "Downloads sheet is missing required columns." });
    }

    const downloadColumn = headers.indexOf("Download");
    const releaseDateColumn = headers.indexOf("Release Date");
    const dataRows = values.slice(1).map((row, index) => {
      const record = {};
      headers.forEach((header, index) => record[header] = String(row[index] || "").trim());
      const releaseDate = rawValues[index + 1][releaseDateColumn];
      if (releaseDate instanceof Date && !isNaN(releaseDate.getTime())) {
        record["Release Date"] = Utilities.formatDate(
          releaseDate,
          spreadsheet.getSpreadsheetTimeZone(),
          "yyyy-MM-dd",
        );
      }
      const link = richTextValues[index + 1][downloadColumn].getLinkUrl();
      if (link) record.Download = link.trim();
      return record;
    }).filter((row) => row.Platform || row.Version || row["Release Date"] || row.Package || row.Download);

    const downloads = dataRows.filter((row) => row.Platform && row.Version && row.Package && /^https:\/\//i.test(row.Download))
      .map((row) => ({
        platform: row.Platform,
        version: row.Version,
        releaseDate: row["Release Date"],
        package: row.Package,
        download: row.Download,
      }));

    if (dataRows.length && !downloads.length) {
      return jsonResponse({
        ok: false,
        error: "No valid download rows were found. Check that each row has the required fields and an HTTPS download link.",
      });
    }

    if (dataRows.length !== downloads.length) {
      console.warn(`Skipped ${dataRows.length - downloads.length} invalid download row(s).`);
    }

    return jsonResponse({ ok: true, downloads });
  } catch (error) {
    console.error("Could not load downloads:", error);
    return jsonResponse({ ok: false, error: "Could not load downloads." });
  }
}

function jsonResponse(value) {
  return ContentService.createTextOutput(JSON.stringify(value)).setMimeType(
    ContentService.MimeType.JSON,
  );
}
