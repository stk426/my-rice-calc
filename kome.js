// 1. 早見表
function addCalc() {
    const input = document.getElementById('rawRice');
    const val = Number(input.value);
    if (val <= 0) return;

    const cooked = Math.round(val * 2.3);
    const water = Math.round(val * 1.23);

    const row = document.createElement('tr');
    row.innerHTML = `
        <td><span class="r-raw">${val}</span></td>
        <td><span class="r-cooked">${cooked}</span></td>
        <td><span class="r-water">${water}</span></td>
        <td><button class="delete-btn" onclick="deleteRow(this)">×</button></td>
    `;
    document.getElementById('tableBody').appendChild(row);
    input.value = "";
    updateTotal();
}

function deleteRow(btn) {
    btn.closest('tr').remove();
    updateTotal();
}

function updateTotal() {
    document.getElementById('totalRaw').innerText = sum('.r-raw').toLocaleString();
    document.getElementById('totalCooked').innerText = sum('.r-cooked').toLocaleString();
    document.getElementById('totalWater').innerText = sum('.r-water').toLocaleString();
}

function sum(cls) {
    return Array.from(document.querySelectorAll(cls))
                .reduce((s, el) => s + Number(el.innerText), 0);
}

// 2. 逆算
function reverseCalculate() {
    const target = document.getElementById('targetCooked').value;
    const result = document.getElementById('neededRaw');
    if (target > 0) {
        result.innerText = Math.round(target * 0.43).toLocaleString();
    } else {
        result.innerText = "0";
    }
}

// 3. 特殊計算 (炊き上がり×追加分÷現在量)×0.43
function specialCalc() {
    const cooked = Number(document.getElementById('s-cooked').value);
    const current = Number(document.getElementById('s-current').value);
    const add = Number(document.getElementById('s-add').value);
    const result = document.getElementById('special-res-val');

    if (cooked > 0 && current > 0 && add > 0) {
        const res = Math.round(((cooked * add) / current) * 0.43);
        result.innerText = res.toLocaleString();
    } else {
        result.innerText = "0";
    }
}