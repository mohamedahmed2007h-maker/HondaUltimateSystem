async function loadUsers() {

    const usersSnap = await window.firebase.getDocs(
        window.firebase.collection(
            window.firebase.db,
            "users"
        )
    );

    let active = 0;
    let expired = 0;
    let blocked = 0;

    let html = `
<h2>المستخدمون</h2>

<table border="1" cellpadding="10">

<tr>
<th>الاسم</th>
<th>المتجر</th>
<th>الإيميل</th>
<th>الدور</th>
<th>الإجراءات</th>
</tr>
`;

usersSnap.forEach(doc => {

    const u = doc.data();
    const sub = u.subscription || {};

    if (sub.isBlocked) {

        blocked++;

    } else if (sub.endDate && new Date(sub.endDate) > new Date()) {

        active++;

    } else {

        expired++;

    }

    html += `
<tr>

<td>${u.name || "-"}</td>

<td>${u.storeName || "-"}</td>

<td>${u.email || "-"}</td>

<td>${u.role || "user"}</td>

<td>

<button onclick="editUser('${doc.id}')">✏️</button>

<button onclick="renewSubscription('${doc.id}')">💳</button>

<button onclick="toggleBlock('${doc.id}')">
${u.subscription?.isBlocked ? "✅" : "🚫"}
</button>

</td>

</tr>
`;

});
html += "</table>";

document.getElementById("users-list").innerHTML = html;

document.getElementById("users-count").textContent = usersSnap.size;

document.getElementById("active-count").textContent = active;

document.getElementById("expired-count").textContent = expired;

document.getElementById("blocked-count").textContent = blocked;

}



window.firebase.onAuthStateChanged(

    window.firebase.auth,

    async (user) => {

        // لا يوجد مستخدم
        if (!user) {

            location.href = "index.html";
            return;

        }

        // تحميل بياناته
        const docRef = window.firebase.doc(
            window.firebase.db,
            "users",
            user.uid
        );

        const docSnap =
            await window.firebase.getDoc(docRef);

        if (!docSnap.exists()) {

            location.href = "index.html";
            return;

        }

       // تحميل بيانات الأدمن
const data = docSnap.data();

// تحقق إنه Admin
if (data.role !== "admin") {

   notify(
    "غير مصرح لك بالدخول",
    "error"
);

setTimeout(() => {

   

}, 1200);

    location.href = "index.html";

    return;
}
await loadUsers();

      

       

    }

);


let selectedUser = null;
window.renewSubscription=function(id){

selectedUser=id;

document.getElementById("subscription-modal").style.display="flex";

}
window.closeSubscriptionModal=function(){

document.getElementById("subscription-modal").style.display="none";

}
window.toggleBlock = async function(id){

    const ref = window.firebase.doc(
        window.firebase.db,
        "users",
        id
    );

    const snap = await window.firebase.getDoc(ref);

    if(!snap.exists()) return;

    const data = snap.data();

    const blocked =
        data.subscription?.isBlocked || false;

    await window.firebase.setDoc(

        ref,

        {

            subscription:{

                ...data.subscription,

                isBlocked: !blocked

            }

        },

        {

            merge:true

        }

    );

    notify(

    blocked
        ? "تم فك حظر الحساب"
        : "تم حظر الحساب"

);

await loadUsers();
}

document.getElementById("save-subscription").onclick = async function () {

    const type =
        document.getElementById("subscription-type").value;

    let startDate = new Date();
    let endDate = new Date();

    if (type === "trial") {

        endDate.setDate(endDate.getDate() + 3);

    }

    if (type === "month") {

        endDate.setMonth(endDate.getMonth() + 1);

    }

    if (type === "year") {

        endDate.setFullYear(endDate.getFullYear() + 1);

    }

    await window.firebase.setDoc(

        window.firebase.doc(
            window.firebase.db,
            "users",
            selectedUser
        ),

        {

            subscription: {

                type,

                startDate:
                    startDate.toISOString(),

                endDate:
                    endDate.toISOString(),

                isBlocked: false

            }

        },

        {

            merge: true

        }

    );

    notify("تم تحديث الاشتراك بنجاح");

await loadUsers();
};

let editingUser = null;

window.editUser = async function(uid){

    editingUser = uid;

    const ref = window.firebase.doc(
        window.firebase.db,
        "users",
        uid
    );

    const snap = await window.firebase.getDoc(ref);

    if(!snap.exists()) return;

    const data = snap.data();

    document.getElementById("edit-name").value =
        data.name || "";

    document.getElementById("edit-store").value =
        data.storeName || "";

    document.getElementById("edit-phone").value =
        data.phone || "";

    document.getElementById("edit-role").value =
        data.role || "user";

    document.getElementById("edit-sub-type").value =
        data.subscription?.type || "trial";

    document.getElementById("edit-block").checked =
        data.subscription?.isBlocked || false;

    document.getElementById("edit-user-modal").style.display =
        "flex";

};

window.closeEditUser = function(){

    document.getElementById("edit-user-modal").style.display =
        "none";

};
document.getElementById("save-user").onclick = async function () {

    if (!editingUser) return;

    const ref = window.firebase.doc(
        window.firebase.db,
        "users",
        editingUser
    );

    const snap = await window.firebase.getDoc(ref);

    if (!snap.exists()) return;

    const data = snap.data();

    await window.firebase.setDoc(

        ref,

        {

            name: document.getElementById("edit-name").value.trim(),

            storeName: document.getElementById("edit-store").value.trim(),

            phone: document.getElementById("edit-phone").value.trim(),

            role: document.getElementById("edit-role").value,

            subscription: {

                ...data.subscription,

                type: document.getElementById("edit-sub-type").value,

                isBlocked:
                    document.getElementById("edit-block").checked

            }

        },

        {

            merge: true

        }

    );

   notify("تم حفظ التعديلات بنجاح");
    closeEditUser();

   await loadUsers();

};


function notify(message, type = "success") {

    Toastify({

        text: message,

        duration: 3000,

        gravity: "bottom",

        position: "left",

        style: {

            background:
                type === "success"
                    ? "#22c55e"
                    : type === "error"
                    ? "#ef4444"
                    : "#3b82f6"

        }

    }).showToast();

}