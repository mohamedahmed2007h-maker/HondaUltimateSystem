function generateMaintenanceCode(maintenanceList) {

    let code;

    do {

        code = Math.floor(10000 + Math.random() * 90000).toString();

    } while (maintenanceList.some(item => item.code === code));

    return code;

}











export function initMaintenance(HondaSystem) {

HondaSystem.prototype.renderMaintenance = function () {
    const mobileCards = document.getElementById("maintenance-mobile-cards");
    if (mobileCards) mobileCards.innerHTML = "";

    this.dom.maintTable.innerHTML = this.data.maintenance.map((m, index) => {

        // ===== Mobile Card =====
        if (mobileCards) {
            const card = document.createElement("div");
            card.className = "expense-card";

            card.innerHTML = `
                <p>🏷️ <strong>الكود:</strong> #${m.code}</p>
<p>👤 <strong>العميل:</strong> ${m.client}</p>
<p>📱 <strong>الجهاز:</strong> ${m.device}</p>
<p>🔧 <strong>العطل:</strong> ${m.fault}</p>
<p>💰 <strong>التكلفة:</strong> ${m.cost} ج.م</p>
<p>
📈 <strong>المكسب:</strong>
<span style="color:var(--honda-success);font-weight:bold;">
${(
    m.partCost > 0
        ? m.cost - m.partCost
        : 0
).toLocaleString()} ج.م
</span>
</p>
<p><strong>📌 الحالة:</strong></p>

<select
    onchange="hondaApp.updateMaintStatus(${index}, this.value)"
    style="
        width:100%;
        margin-top:8px;
        padding:10px;
        border-radius:10px;
        font-weight:bold;
        background:#111827;
        color:white;
        border:1px solid #334155;
    ">

    <option value="قيد الإصلاح"
        ${m.status==="قيد الإصلاح" ? "selected" : ""}>
        قيد الإصلاح
    </option>

    <option value="تم التصليح"
        ${m.status==="تم التصليح" ? "selected" : ""}>
        تم التصليح
    </option>

</select>
                <div class="expense-actions">

                    <button class="btn-action btn-edit"
                        onclick="hondaApp.editMaintCost(${index})">
                        ✏️ تعديل
                    </button>

                    <button class="btn-action btn-del"
                        onclick="hondaApp.deleteMaintenance(${index})">
                        حذف
                    </button>

                </div>
            `;

            mobileCards.appendChild(card);
        }

        // ===== Desktop Table =====
        return `
            <tr>
                <td><b>#${m.code}</b></td>
                <td>${m.client}</td>
                <td>${m.device}</td>
                <td>${m.fault}</td>
               <td><b>${m.cost} ج.م</b></td>

<td style="color:var(--honda-success);font-weight:bold;">
   ${(
    m.partCost > 0
        ? m.cost - m.partCost
        : 0
).toLocaleString()} ج.م
</td>

<td>
                    <select
                        onchange="hondaApp.updateMaintStatus(${index}, this.value)"
                        style="padding:5px;border-radius:5px;font-weight:700;color:${m.status==="تم التصليح" ? "var(--honda-success)" : "var(--honda-warning)"};background:var(--bg-main);">

                        <option value="قيد الإصلاح"
                            ${m.status==="قيد الإصلاح" ? "selected":""}>
                            قيد الإصلاح
                        </option>

                        <option value="تم التصليح"
                            ${m.status==="تم التصليح" ? "selected":""}>
                            تم التصليح
                        </option>

                    </select>
                </td>

                <td>

                    <button class="btn-action btn-edit"
                        onclick="hondaApp.editMaintCost(${index})">
                        ✏️ تعديل التكلفة
                    </button>

                    <button class="btn-action btn-del"
                        onclick="hondaApp.deleteMaintenance(${index})">
                        حذف
                    </button>

                </td>

            </tr>
        `;

    }).join("");

};



                HondaSystem.prototype.generateMaintenanceCode = function () {
if (!this.canEdit()) return;
    let code;

    do {
        code = Math.floor(10000 + Math.random() * 90000).toString();
    } while (this.data.maintenance.some(item => item.code === code));

    return code;

}


                HondaSystem.prototype.deleteMaintenance = function(index){
if (!this.canEdit()) return;
    this.deleteType = "maintenance";

    this.currentMaintenanceIndex = index;

    document.getElementById("delete-modal").style.display = "flex";

}


HondaSystem.prototype.confirmDeleteMaintenance = async function(){
if (!this.canEdit()) return;
    const index = this.currentMaintenanceIndex;

    const item = this.data.maintenance[index];

    this.data.maintenance.splice(index,1);

    this.addLog(
        "حذف صيانة",
        `تم حذف جهاز الصيانة [${item.device}] للعميل [${item.client}]`
    );

    await this.saveData();

    this.renderAll();

    document.getElementById("delete-modal").style.display = "none";

    this.currentMaintenanceIndex = null;

    this.deleteType = null;

    this.notify("تم حذف جهاز الصيانة بنجاح");

}
HondaSystem.prototype.updateMaintStatus = async function(index, newStatus) {
     if (!this.canEdit()) return;
                        const m = this.data.maintenance[index];
                    const prevStatus = m.status;
                    m.status = newStatus;
                    if (newStatus === "تم التصليح" && prevStatus !== "تم التصليح") {
                        this.addLog("إتمام صيانة", `تم إصلاح وتسليم جهاز [${m.device}] للعميل [${m.client}] بالتكلفة [${m.cost} ج.م]`);
                    }
                    await this.saveData();
                    this.renderAll();
                    this.notify(`تم تحديث ملف الصيانة بنجاح إلى: ${newStatus}`);
                }
               HondaSystem.prototype.editMaintCost = function(index) {
                if (!this.canEdit()) return;

    this.currentMaintenanceEditIndex = index;

    const m = this.data.maintenance[index];

    document.getElementById("new-price-input").value = m.cost;

    document.getElementById("edit-price-modal").style.display = "flex";

}
HondaSystem.prototype.saveEditedMaintenance = async function() {
if (!this.canEdit()) return;
    const m = this.data.maintenance[this.currentMaintenanceEditIndex];

    const value = parseFloat(
        document.getElementById("new-price-input").value
    );

    if (isNaN(value) || value <= 0) {

        this.notify("من فضلك أدخل تكلفة صحيحة", "warning");

        return;

    }

    m.cost = value;

    this.addLog(
        "تعديل صيانة",
        `تم تعديل تكلفة صيانة جهاز [${m.device}] للعميل [${m.client}] إلى [${value} ج.م]`
    );

    await this.saveData();

    this.renderAll();

    document.getElementById("edit-price-modal").style.display = "none";

    this.currentMaintenanceEditIndex = null;

    this.notify("تم تعديل قيمة الفاتورة بنجاح");

}
}