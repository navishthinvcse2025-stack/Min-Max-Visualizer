const arrayInput = document.getElementById("arrayInput");
const arraySize = document.getElementById("arraySize");

const sampleBtn = document.getElementById("sampleBtn");
const randomBtn = document.getElementById("randomBtn");
const clearBtn = document.getElementById("clearBtn");
const runBtn = document.getElementById("runBtn");

const minValue = document.getElementById("minValue");
const maxValue = document.getElementById("maxValue");
const dcComparisons = document.getElementById("dcComparisons");
const naiveComparisons = document.getElementById("naiveComparisons");
const reductionValue = document.getElementById("reductionValue");

const resultStatus = document.getElementById("resultStatus");

const arrayVisualization =
    document.getElementById("arrayVisualization");

const algorithmTree =
    document.getElementById("algorithmTree");

const comparisonTable =
    document.getElementById("comparisonTable");

const comparisonChart =
    document.getElementById("comparisonChart");


const LAB_SAMPLE = [3, 1, 7, 4, 9, 2, 8, 5, 6, 0];

let chart = null;


document.addEventListener("DOMContentLoaded", function () {
    updateArraySize();
    renderArray(LAB_SAMPLE);
    createChart();
});


function getArray() {
    const text = arrayInput.value.trim();

    if (text === "") {
        throw new Error("Please enter an array.");
    }

    const parts = text.split(/[\s,]+/);
    const values = [];

    for (let i = 0; i < parts.length; i++) {
        const number = Number(parts[i]);

        if (!Number.isInteger(number)) {
            throw new Error("Please enter integers only.");
        }

        values.push(number);
    }

    return values;
}


function updateArraySize() {
    try {
        const values = getArray();
        arraySize.textContent = values.length;
    } catch (error) {
        arraySize.textContent = "0";
    }
}


arrayInput.addEventListener("input", updateArraySize);


sampleBtn.addEventListener("click", function () {
    arrayInput.value = LAB_SAMPLE.join(", ");
    updateArraySize();
    clearError();
    renderArray(LAB_SAMPLE);
    setStatus("READY");
});


randomBtn.addEventListener("click", function () {
    const size = Math.floor(Math.random() * 6) + 5;
    const values = [];

    for (let i = 0; i < size; i++) {
        values.push(Math.floor(Math.random() * 100) + 1);
    }

    arrayInput.value = values.join(", ");
    updateArraySize();
    clearError();
    renderArray(values);
    setStatus("READY");
});


clearBtn.addEventListener("click", function () {
    arrayInput.value = "";
    arraySize.textContent = "0";

    minValue.textContent = "—";
    maxValue.textContent = "—";
    dcComparisons.textContent = "—";
    naiveComparisons.textContent = "—";
    reductionValue.textContent = "—";

    clearError();
    setStatus("WAITING");

    arrayVisualization.innerHTML =
        '<div class="empty-state">' +
        '<div class="empty-icon">▦</div>' +
        '<p>Enter an array and run the algorithm.</p>' +
        '</div>';

    algorithmTree.innerHTML =
        '<div class="empty-state">' +
        '<div class="empty-icon">⌘</div>' +
        '<p>Algorithm execution steps will appear here.</p>' +
        '</div>';
});


runBtn.addEventListener("click", async function () {
    clearError();

    let values;

    try {
        values = getArray();
    } catch (error) {
        showError(error.message);
        return;
    }

    setLoading(true);
    setStatus("RUNNING");

    try {
        const response = await fetch("/analyze", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                array: values
            })
        });

        const data = await response.json();

        if (!response.ok || !data.success) {
            throw new Error(
                data.error || "Algorithm execution failed."
            );
        }

        showResults(data);

        renderArray(
            values,
            data.min,
            data.max
        );

        renderSteps(data.steps);

        if (data.performance) {
            updateTable(data.performance);
            updateChart(data.performance);
        }

        setStatus("COMPLETED");

    } catch (error) {
        console.error(error);
        showError(error.message);
        setStatus("ERROR");

    } finally {
        setLoading(false);
    }
});


function showResults(data) {
    minValue.textContent = data.min;
    maxValue.textContent = data.max;

    dcComparisons.textContent =
        formatNumber(data.dc_comparisons);

    naiveComparisons.textContent =
        formatNumber(data.naive_comparisons);

    if (
        data.reduction_percentage !== undefined &&
        data.reduction_percentage !== null
    ) {
        reductionValue.textContent =
            Number(data.reduction_percentage).toFixed(2) + "%";
    } else {
        reductionValue.textContent = "—";
    }
}


function renderArray(values, minimum, maximum) {
    if (!values || values.length === 0) {
        return;
    }

    const wrapper = document.createElement("div");
    wrapper.className = "array-items";

    let largest = 1;

    for (let i = 0; i < values.length; i++) {
        largest = Math.max(
            largest,
            Math.abs(values[i])
        );
    }

    for (let i = 0; i < values.length; i++) {
        const value = values[i];

        const item = document.createElement("div");
        item.className = "array-item";

        if (minimum !== undefined && value === minimum) {
            item.classList.add("minimum");
        }

        if (maximum !== undefined && value === maximum) {
            item.classList.add("maximum");
        }

        const bar = document.createElement("div");
        bar.className = "array-bar";
        bar.textContent = value;

        const height =
            40 + (Math.abs(value) / largest) * 90;

        bar.style.height = height + "px";

        const index = document.createElement("span");
        index.className = "array-item-index";
        index.textContent = "[" + i + "]";

        item.appendChild(bar);
        item.appendChild(index);

        wrapper.appendChild(item);
    }

    arrayVisualization.innerHTML = "";
    arrayVisualization.appendChild(wrapper);
}


function renderSteps(steps) {
    if (!steps || steps.length === 0) {
        algorithmTree.innerHTML =
            '<div class="empty-state">' +
            '<div class="empty-icon">⌘</div>' +
            '<p>No execution steps available.</p>' +
            '</div>';
        return;
    }

    const container = document.createElement("div");
    container.className = "tree-container";

    for (let i = 0; i < steps.length; i++) {
        const step = steps[i];

        const level = document.createElement("div");
        level.className = "tree-level";

        const node = document.createElement("div");
        node.className = "tree-node";

        if (step.type === "combine") {
            node.classList.add("combine");
        }

        if (step.type === "final") {
            node.classList.add("final");
        }

        const title = document.createElement("span");
        title.className = "node-title";
        title.textContent = getStepTitle(step.type);

        const value = document.createElement("span");
        value.className = "node-value";
        value.textContent = getStepValue(step);

        node.appendChild(title);
        node.appendChild(value);

        level.appendChild(node);
        container.appendChild(level);
    }

    algorithmTree.innerHTML = "";
    algorithmTree.appendChild(container);
}


function getStepTitle(type) {
    if (type === "divide") {
        return "DIVIDE";
    }

    if (type === "base") {
        return "BASE CASE";
    }

    if (type === "combine") {
        return "COMBINE";
    }

    if (type === "final") {
        return "FINAL RESULT";
    }

    return "STEP";
}


function getStepValue(step) {
    if (step.type === "divide") {
        return "[" + step.low + " ... " + step.high + "]";
    }

    if (step.type === "base") {
        return "min = " + step.min + ", max = " + step.max;
    }

    if (step.type === "combine") {
        return "min = " + step.min + ", max = " + step.max;
    }

    if (step.type === "final") {
        return "min = " + step.min + ", max = " + step.max;
    }

    return "—";
}


function updateTable(performance) {
    comparisonTable.innerHTML = "";

    for (let i = 0; i < performance.length; i++) {
        const row = performance[i];

        let reduction = 0;

        if (row.naive_comparisons > 0) {
            reduction =
                (
                    (row.naive_comparisons - row.dc_comparisons) /
                    row.naive_comparisons
                ) * 100;
        }

        const tr = document.createElement("tr");

        tr.innerHTML =
            "<td>" + formatNumber(row.size) + "</td>" +
            "<td>" + formatNumber(row.dc_comparisons) + "</td>" +
            "<td>" + formatNumber(row.naive_comparisons) + "</td>" +
            "<td>" + formatNumber(row.formula) + "</td>" +
            "<td>" + reduction.toFixed(2) + "%</td>";

        comparisonTable.appendChild(tr);
    }
}


function createChart() {
    if (!comparisonChart) {
        return;
    }

    const ctx = comparisonChart.getContext("2d");

    chart = new Chart(ctx, {
        type: "line",

        data: {
            labels: ["10", "100", "1000", "10000"],

            datasets: [
                {
                    label: "Divide & Conquer",
                    data: [13, 148, 1498, 14998],
                    borderWidth: 2,
                    tension: 0.3
                },
                {
                    label: "Naive",
                    data: [18, 198, 1998, 19998],
                    borderWidth: 2,
                    tension: 0.3
                }
            ]
        },

        options: {
            responsive: true,
            maintainAspectRatio: false,

            plugins: {
                legend: {
                    position: "bottom"
                }
            },

            scales: {
                x: {
                    title: {
                        display: true,
                        text: "Array Size"
                    }
                },

                y: {
                    beginAtZero: true,

                    title: {
                        display: true,
                        text: "Number of Comparisons"
                    }
                }
            }
        }
    });
}


function updateChart(performance) {
    if (!chart) {
        return;
    }

    const labels = [];
    const dcValues = [];
    const naiveValues = [];

    for (let i = 0; i < performance.length; i++) {
        labels.push(performance[i].size);
        dcValues.push(performance[i].dc_comparisons);
        naiveValues.push(performance[i].naive_comparisons);
    }

    chart.data.labels = labels;
    chart.data.datasets[0].data = dcValues;
    chart.data.datasets[1].data = naiveValues;

    chart.update();
}


function setStatus(status) {
    resultStatus.textContent = status;

    if (status === "RUNNING") {
        resultStatus.style.background = "#fef3c7";
        resultStatus.style.color = "#d97706";
    } else if (status === "COMPLETED") {
        resultStatus.style.background = "#dcfce7";
        resultStatus.style.color = "#16a34a";
    } else if (status === "ERROR") {
        resultStatus.style.background = "#fee2e2";
        resultStatus.style.color = "#dc2626";
    } else {
        resultStatus.style.background = "#f8fafc";
        resultStatus.style.color = "#64748b";
    }
}


function showError(message) {
    arrayInput.classList.add("input-error");

    let error = document.getElementById("inputError");

    if (!error) {
        error = document.createElement("div");
        error.id = "inputError";
        error.className = "error-message";

        arrayInput.parentElement.appendChild(error);
    }

    error.textContent = message;
}


function clearError() {
    arrayInput.classList.remove("input-error");

    const error = document.getElementById("inputError");

    if (error) {
        error.remove();
    }
}


function setLoading(loading) {
    if (loading) {
        runBtn.disabled = true;
        runBtn.innerHTML = "<span>⟳</span> Analyzing...";
    } else {
        runBtn.disabled = false;
        runBtn.innerHTML =
            "<span>▶</span> Run Min-Max Analysis";
    }
}


function formatNumber(value) {
    if (value === null || value === undefined) {
        return "—";
    }

    return Number(value).toLocaleString("en-IN");
}