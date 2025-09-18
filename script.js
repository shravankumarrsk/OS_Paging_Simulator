const memorySize = 100;
let memory = new Array(memorySize).fill(null);
let processes = {};

function renderMemory() {
  const container = document.getElementById("memoryContainer");
  container.innerHTML = "";

  memory.forEach((block, index) => {
    const div = document.createElement("div");
    div.classList.add("memory-block");

    if (block) {
      div.classList.add("allocated");
      div.title = block;
    } else {
      div.classList.add("free");
    }

    container.appendChild(div);
  });
}

function addProcess() {
    const name = document.getElementById("processName").value;
    const size = parseInt(document.getElementById("processSize").value);
    const strategy = document.getElementById("allocationStrategy").value;
  
    if (!name || isNaN(size)) {
      alert("Please enter valid process name and size.");
      return;
    }
  
    if (processes[name]) {
      alert("Process with this name already exists.");
      return;
    }
  
    const freeBlocks = [];
    let i = 0;
  
    while (i < memory.length) {
      if (memory[i] === null) {
        let start = i;
        let count = 0;
        while (i < memory.length && memory[i] === null) {
          count++;
          i++;
        }
        freeBlocks.push({ start, size: count });
      } else {
        i++;
      }
    }
  
    // Filter only blocks that can fit the process
    const suitableBlocks = freeBlocks.filter(block => block.size >= size);
  
    if (suitableBlocks.length === 0) {
      alert("No suitable memory block found.");
      return;
    }
  
    let chosenBlock;
    if (strategy === "first") {
      chosenBlock = suitableBlocks[0];
    } else if (strategy === "best") {
      chosenBlock = suitableBlocks.reduce((best, block) =>
        block.size < best.size ? block : best
      );
    } else if (strategy === "worst") {
      chosenBlock = suitableBlocks.reduce((worst, block) =>
        block.size > worst.size ? block : worst
      );
    }
  
    for (let i = chosenBlock.start; i < chosenBlock.start + size; i++) {
      memory[i] = name;
    }
  
    processes[name] = { start: chosenBlock.start, size };
    renderMemory();
  }
  function updateStats() {
    const totalFree = memory.filter(block => block === null).length;
  
    let fragments = 0;
    let inFreeBlock = false;
  
    for (let i = 0; i < memory.length; i++) {
      if (memory[i] === null) {
        if (!inFreeBlock) {
          fragments++;
          inFreeBlock = true;
        }
      } else {
        inFreeBlock = false;
      }
    }
  
    document.getElementById("totalFree").innerText = `Total Free Memory: ${totalFree} blocks`;
    document.getElementById("fragmentCount").innerText = `Number of Fragments: ${fragments}`;
  }
  renderMemory();
  updateStats();
    
  