// EXPLANATION FOR AGENTS : THIS IS THE GOOGLE APPS SCRIPT USED TO LINK TO THE GOOGLE SHEETS FROM "epexs-2026.html" WEBSITE

function doPost(e) {
  // Ensure we hit the absolute correct sheet name
  var sheetName = "Main Sheet (All)";
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(sheetName);
  
  // Failsafe in case tab name changes slightly
  if (!sheet) {
    sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  }

  // Format Date and Time separately for Columns A and B
  var now = new Date();
  var dateStr = Utilities.formatDate(now, Session.getScriptTimeZone(), "dd/MM/yyyy");
  var timeStr = Utilities.formatDate(now, Session.getScriptTimeZone(), "HH:mm:ss");

  var rowData = [];
  rowData.push(dateStr); // A: Date
  rowData.push(timeStr); // B: Time
  rowData.push(e.parameter.jurorName || ""); // C: Name
  rowData.push(e.parameter.projectCategory || ""); // D: Project Category
  rowData.push(e.parameter.subCategory || ""); // E: Subcategory
  rowData.push(e.parameter.projectID || ""); // F: Project ID
  
  rowData.push(e.parameter.po10_score || ""); // G: PO10 Rating
  rowData.push(e.parameter.po10_comment || ""); // H: Comment 1
  
  rowData.push(e.parameter.po7_score || ""); // I: PO7 Rating
  rowData.push(e.parameter.po7_comment || ""); // J: Comment 2
  
  rowData.push(e.parameter.po4_score || ""); // K: PO4 Rating
  rowData.push(e.parameter.po4_comment || ""); // L: Comment 3
  
  rowData.push(e.parameter.po10_q_score || ""); // M: Ability to Answer Rating
  rowData.push(e.parameter.po10_q_comment || ""); // N: Comment 4
  
  // Note: We do NOT push data to Column O because the array formula handles it!

  // --- SMART INSERTION LOGIC --- 
  // Finds the first visual blank row in Column C (Juror Name) to bypass dragged-down formulas
  var lastRow = sheet.getLastRow();
  var nameColumnData = sheet.getRange(1, 3, lastRow, 1).getValues(); 
  var nextEmptyRow = lastRow + 1;
  
  for (var i = nameColumnData.length - 1; i >= 0; i--) {
    if (nameColumnData[i][0] !== "") {
      nextEmptyRow = i + 2;
      break;
    }
  }

  // Inject data directly into the precise empty row
  sheet.getRange(nextEmptyRow, 1, 1, rowData.length).setValues([rowData]);
  
  return ContentService.createTextOutput("Success").setMimeType(ContentService.MimeType.TEXT);
}