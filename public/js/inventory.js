export function initInventory(HondaSystem) {

 HondaSystem.prototype.closeSaleModal = function() {
                document.getElementById("sale-modal").style.display = "none";

            }

HondaSystem.prototype.sellDevice = async function(index){

                this.currentSaleIndex = index;

                document.getElementById("sale-modal").style.display = "flex";

            }

HondaSystem.prototype.confirmSale = async function(){
if (!this.canEdit()) return;
                const item = this.data.inventory[this.currentSaleIndex];
                const client = document.getElementById("sale-client").value.trim();
                const phone = document.getElementById("sale-phone").value.trim();
                if(!/^01\d{9}$/.test(phone)){
              this.notify("رقم الهاتف غير صحيح", "warning");
                    return;
                }
                const salePrice = parseFloat(



                    document.getElementById("sale-price").value
                );
                const payment =
                    document.getElementById("sale-payment").value;
                const paymentReference =
                    document.getElementById("payment-reference").value.trim();
               if (payment !== "كاش" && !paymentReference) {
  this.notify("يرجى إدخال رقم العملية", "warning");
    return;
}
                
                const note =
                    document.getElementById("sale-note").value.trim();

                if (!item) return;

              if (!client) {
this.notify("يرجى إدخال اسم العميل", "warning");    return;
}
                

               if (!phone) {
this.notify("يرجى إدخال رقم الهاتف", "warning");    return;
}
                

              if (isNaN(salePrice) || salePrice <= 0) {
this.notify("يرجى إدخال سعر بيع صحيح", "warning");    return;
}
                

               if (!payment) {
this.notify("يرجى اختيار طريقة الدفع", "warning");    return;
}
            
               const saleDate = Date.now();

const warrantyEnd =
    item.warrantyDays > 0
        ? saleDate + (item.warrantyDays * 24 * 60 * 60 * 1000)
        : null;
        item.saleStatus = "مباع";

item.saleDate = saleDate;
item.warrantyEnd = warrantyEnd;
               item.client = client;

                item.phone = phone;

                item.payment = payment;

                item.paymentReference = paymentReference;

                item.note = note;

                if (!isNaN(salePrice))
                    item.price = salePrice;
            this.addLog(
    "بيع",
   `تم بيع ${item.name}
للعميل ${client}
بسعر ${item.price}
طريقة الدفع ${payment}`,
{
    imei: item.imei,
    client,
    phone,
    payment,
    paymentReference,
    note,

    // 👇 أضف السطر ده
   profit: item.costPrice > 0
    ? item.price - item.costPrice
    : 0,

    warrantyDays: item.warrantyDays,
    warrantyEnd
}
);


              
 this.data.sales.push({
    id: Date.now(),
    imei: item.imei,
    code: item.code,
    name: item.name,
    client: client,
    phone: phone,
    payment: payment,
    paymentReference: paymentReference,
    note: note,
    salePrice: item.price,
    costPrice: item.costPrice,
   profit: item.costPrice > 0
    ? item.price - item.costPrice
    : 0,
    saleDate,
warrantyDays: item.warrantyDays,
warrantyEnd,
  date: new Date().toLocaleDateString("ar-EG"),
timestamp: Date.now()
});

                await this.saveData();

                this.renderAll();

              

               document.getElementById("invoice-content").innerHTML = `

<table style="
width:100%;
border-collapse:collapse;
font-size:17px;
margin-top:20px;
">

<tr>
<td style="padding:10px;font-weight:bold;">📱 الجهاز</td>
<td style="padding:10px;">${item.name}</td>
</tr>

<tr style="background:#f8fafc;">
<td style="padding:10px;font-weight:bold;">🏷️ الكود</td>
<td style="padding:10px;">${item.code}</td>
</tr>

<tr>
<td style="padding:10px;font-weight:bold;">🔑 IMEI</td>
<td style="padding:10px;">${item.imei}</td>
</tr>

<tr style="background:#f8fafc;">
<td style="padding:10px;font-weight:bold;">👤 العميل</td>
<td style="padding:10px;">${client}</td>
</tr>

<tr>
<td style="padding:10px;font-weight:bold;">📞 الهاتف</td>
<td style="padding:10px;">${phone}</td>
</tr>

<tr style="background:#f8fafc;">
<td style="padding:10px;font-weight:bold;">💰 السعر</td>
<td style="
padding:10px;
font-size:22px;
font-weight:bold;
color:#16a34a;
">
${item.price.toLocaleString()} ج.م
</td>
</tr>

<tr>
<td style="padding:10px;font-weight:bold;">💳 طريقة الدفع</td>
<td style="padding:10px;">${payment}</td>
</tr>

${
paymentReference
?
`
<tr style="background:#f8fafc;">
<td style="padding:10px;font-weight:bold;">🧾 رقم العملية</td>
<td style="padding:10px;">${paymentReference}</td>
</tr>
`
:""
}

${
item.warrantyDays>0
?
`
<tr>
<td style="padding:10px;font-weight:bold;">🛡️ الضمان</td>
<td style="padding:10px;">${item.warrantyDays} يوم</td>
</tr>

<tr style="background:#f8fafc;">
<td style="padding:10px;font-weight:bold;">📅 ينتهي</td>
<td style="padding:10px;">
${new Date(warrantyEnd).toLocaleDateString("ar-EG")}
</td>
</tr>
`
:""
}

${
note
?
`
<tr>
<td style="padding:10px;font-weight:bold;">📝 ملاحظات</td>
<td style="padding:10px;">${note}</td>
</tr>
`
:""
}

</table>

<hr style="margin:30px 0;">

<div style="
text-align:center;
font-size:14px;
color:#666;
">

شكراً لتعاملكم معنا ❤️

</div>

`;


this.lastInvoice = {
    storeName: this.data.currentUser.storeName,
    item,
    client,
    phone,
    payment,
    paymentReference,
    note,
    warrantyEnd
};

document.getElementById("invoice-modal").style.display = "flex";

                document.getElementById("sale-client").value = "";
document.getElementById("sale-phone").value = "";
document.getElementById("sale-price").value = "";
document.getElementById("sale-payment").value = "كاش";
document.getElementById("payment-reference").value = "";
document.getElementById("sale-note").value = "";
document.getElementById("payment-reference-box").style.display = "none";

                this.closeSaleModal();

              this.notify("تم بيع الجهاز بنجاح");
};
             
            





HondaSystem.prototype.editInvPrice = function(index) {
if (!this.canEdit()) return;
    this.currentEditIndex = index;

    const item = this.data.inventory[index];

    document.getElementById("new-price-input").value = item.price;

    document.getElementById("edit-price-modal").style.display = "flex";

};

HondaSystem.prototype.saveEditedPrice = async function() {
if (!this.canEdit()) return;
    const item = this.data.inventory[this.currentEditIndex];

    const currentPrice = item.price;

    const newPrice = parseFloat(
        document.getElementById("new-price-input").value
    );

    if (isNaN(newPrice) || newPrice <= 0) {

        this.notify("من فضلك أدخل سعر صحيح", "warning");

        return;

    }

    item.price = newPrice;

    this.addLog(
        "تعديل سعر",
        `تم تعديل سعر الجهاز [${item.name}] من ${currentPrice} إلى ${newPrice} ج.م`
    );

    await this.saveData();

    this.renderAll();

    document.getElementById("edit-price-modal").style.display = "none";

    this.currentExpenseId = null;

    this.notify("تم تعديل السعر بنجاح");

    this.currentMaintenanceEditIndex = null;

};




HondaSystem.prototype.deleteInv = function(index){
if (!this.canEdit()) return;
    this.deleteType = "inventory";

    this.currentDeleteIndex = index;

    document.getElementById("delete-modal").style.display = "flex";

}


HondaSystem.prototype.confirmDeleteInv = async function(){
if (!this.canEdit()) return;
    const index = this.currentDeleteIndex;

    const item = this.data.inventory[index];

    // لو الجهاز مباع احذف عملية البيع كمان
    if (item.saleStatus === "مباع") {

        this.data.sales = this.data.sales.filter(
            sale => sale.imei !== item.imei
        );

    }

    // حذف الجهاز من المخزون
    this.data.inventory.splice(index,1);

    this.addLog(
        "حذف جهاز",
        `تم حذف الجهاز [${item.name}] وسريال [${item.imei}]`
    );

    await this.saveData();

    this.renderAll();

    document.getElementById("delete-modal").style.display = "none";

    this.notify("تم حذف الجهاز بنجاح");

    this.deleteType = null;
    this.currentDeleteIndex = null;
}
                


HondaSystem.prototype.renderInventory = function () {
    if (!this.dom.invTable) return;

    const mobileCards = document.getElementById("inventory-mobile-cards");
    mobileCards.innerHTML = "";

    this.dom.invTable.innerHTML = this.data.inventory.map((i, index) => {

        // ====== Mobile Card ======
        const card = document.createElement("div");
        card.className = "expense-card";

        card.innerHTML = `
            <p>📦 <strong>الجهاز:</strong> ${i.name}</p>
            <p>🏷️ <strong>الكود:</strong> ${i.code}</p>
            <p>📱 <strong>IMEI:</strong> ${i.imei}</p>
            <p>💰 <strong>السعر:</strong> ${i.price} ج.م</p>
            <p>
📈 <strong>المكسب:</strong>
<span style="color:var(--honda-success);font-weight:bold;">
${(
    i.costPrice > 0
        ? i.price - i.costPrice
        : 0
).toLocaleString()} ج.م
</span>
</p>
            <p>⭐ <strong>الحالة:</strong> ${i.status}</p>

            <p>🛡️ <strong>الضمان:</strong>
            ${
                i.warrantyDays > 0
                    ? (
                        i.saleStatus === "مباع"
                            ? `حتى ${new Date(i.warrantyEnd).toLocaleDateString("ar-EG")}`
                            : `${i.warrantyDays} يوم`
                    )
                    : "بدون ضمان"
            }
            </p>

            <p>📌 <strong>حالة البيع:</strong> ${i.saleStatus}</p>

            <div class="expense-actions">

                <button class="btn-action btn-edit"
                    onclick="hondaApp.editInvPrice(${index})">
                    ✏️ تعديل السعر
                </button>

                ${
                    i.saleStatus === "متاح"
                        ? `
                        <button class="btn-action btn-sale"
                            onclick="hondaApp.sellDevice(${index})">
                            💰 بيع
                        </button>
                        `
                        : `
                        <button class="btn-action"
                            style="background:#10b981;cursor:not-allowed;opacity:.85;">
                            ✅ تم البيع
                        </button>
                        `
                }

                <button class="btn-action btn-del"
                    onclick="hondaApp.deleteInv(${index})">
                    حذف
                </button>

            </div>
        `;

        mobileCards.appendChild(card);

        // ====== Desktop Table ======
        return `
            <tr>
                <td><b style="color:var(--honda-accent)">${i.code}</b></td>
                <td>${i.name}</td>
                <td><code>${i.imei}</code></td>
               <td><b>${i.price} ج.م</b></td>

<td>
    <span style="color:var(--honda-success);font-weight:bold;">
${(
    i.costPrice > 0
        ? i.price - i.costPrice
        : 0
).toLocaleString()} ج.م
</span>
</td>

<td>${i.status}</td>

                <td>
                ${
                    i.warrantyDays > 0
                        ? (
                            i.saleStatus === "مباع"
                                ? `🛡️ حتى ${new Date(i.warrantyEnd).toLocaleDateString("ar-EG")}`
                                : `🛡️ ${i.warrantyDays} يوم`
                        )
                        : "بدون ضمان"
                }
                </td>

               <td>
    ${
        i.saleStatus === "متاح"
            ? `
            <button class="btn-action btn-sale"
                onclick="hondaApp.sellDevice(${index})">
                💰 بيع
            </button>
            `
            : `
            <button class="btn-action"
                style="background:#10b981;cursor:not-allowed;opacity:.85;">
                ✅ تم البيع
            </button>
            `
    }
</td>

<td style="display:flex;flex-direction:column;align-items:center;gap:8px;">

    <button class="btn-action btn-edit"
        onclick="hondaApp.editInvPrice(${index})">
        ✏️ تعديل السعر
    </button>

    <button class="btn-action btn-del"
        onclick="hondaApp.deleteInv(${index})">
        حذف
    </button>

</td>
            </tr>
        `;

    }).join("");

};
}