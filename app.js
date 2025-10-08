console.log("Hello, B2S!");
// Defining constants
const viz = document.getElementById("tableauViz");
let workbook;
let vizActiveSheet;
let dashboard;
let listSheets;

// Making a function which will allow us to get informtion on our visualization

function logWorkbookInformation() {
  workbook = viz.workbook;
  console.log(`The workbook is named ${workbook.name}`);

  //   find the sheets within the workbook
  let sheets = workbook.publishedSheetsInfo;
  sheets.forEach((element) => {
    index = element.index;
    console.log(`The sheet with index ${index} is ${element.name}`);
  });

  vizActiveSheet = workbook.activeSheet;
  console.log(`The active sheet is ${vizActiveSheet.name}`);

  listSheets = vizActiveSheet.worksheets;
  listSheets.forEach((element) => {
    index = element.index;
    console.log(`The sheet with index ${index} is ${element.name}`);
  });
}

viz.addEventListener("firstinteractive", logWorkbookInformation);

// Step 1: define buttons

const onwButton = document.getElementById("onw");
const clearButton = document.getElementById("clear");
const undoButton = document.getElementById("undo");

// Step 2: define the button functions

function onwFunction() {
  listSheets.forEach((element) => {
    element.applyFilterAsync("State", ["Washington", "Oregon"], "replace");
  });
}

function clearFunction() {
  listSheets.forEach((element) => {
    element.clearFilterAsync("State");
  });
}

function undoFunction() {
  viz.undoAsync();
}

// Step 3: attach the functions to event listeners
onwButton.addEventListener("click", onwFunction);
clearButton.addEventListener("click", clearFunction);
undoButton.addEventListener("click", undoFunction);
