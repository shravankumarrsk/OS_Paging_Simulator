const frameSizeKB = 4;
const totalFrames = 16;
let memory = new Array(totalFrames).fill(null);
let processes = {};

function renderMemory() {
  const container = document.getElementById("memoryContainer");
  container.innerHTML = "";

  memory.forEach((frame, i) => {
    const div = document.createElement("div");
    div.className = "memory-block";
    if (frame) {
      div.classList.add("allocated");
      div.innerText = frame;
    } else {
      div.innerText = "Free";
    }
    container.appendChild(div);
  });
}

function renderPageTables() {
  const tableDiv = document.getElementById("pageTables");
  tableDiv.innerHTML = "";

  for (const [pname, pages] of Object.entries(processes)) {
    const table = document.createElement("div");
    table.className = "page-table";

    const title = document.createElement("strong");
    title.innerText = `Process: ${pname}`;
    table.appendChild(title);

    pages.forEach((frame, pageIndex) => {
      const line = document.createElement("div");
      line.innerText = `Page ${pageIndex} → Frame ${frame}`;
      table.appendChild(line);
    });

    tableDiv.appendChild(table);
  }
}

function addProcess() {
  const name = document.getElementById("processName").value;
  const sizeKB = parseInt(document.getElementById("processSize").value);

  if (!name || isNaN(sizeKB)) return alert("Enter valid name and size.");
  if (processes[name]) return alert("Process already exists!");

  const pagesNeeded = Math.ceil(sizeKB / frameSizeKB);
  const freeFrames = memory.reduce((acc, val, i) => val === null ? [...acc, i] : acc, []);

  if (freeFrames.length < pagesNeeded) {
    alert("Not enough free frames!");
    return;
  }

  const allocated = freeFrames.slice(0, pagesNeeded);
  processes[name] = [];

  allocated.forEach((frameIndex, pageIndex) => {
    memory[frameIndex] = `${name}[${pageIndex}]`;
    processes[name].push(frameIndex);
  });

  renderMemory();
  renderMemory();
renderPageTables();
updateStats();

  renderPageTables();
}

function removeProcess() {
  const name = document.getElementById("processName").value;
  if (!processes[name]) return alert("Process not found!");

  processes[name].forEach(frameIndex => {
    memory[frameIndex] = null;
  });

  delete processes[name];
  renderMemory();
  renderMemory();
renderPageTables();
updateStats();

  renderPageTables();
}

renderMemory();
renderPageTables();
function updateStats() {
    const free = memory.filter(m => m === null).length;
    const used = memory.length - free;
  
    document.getElementById("freeFrames").innerText = `Free Frames: ${free}`;
    document.getElementById("usedFrames").innerText = `Used Frames: ${used}`;
  }
  renderMemory();
renderPageTables();
updateStats(); // ← add this

  