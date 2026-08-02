export function initFirebaseService(HondaSystem) {

HondaSystem.prototype.saveData = async function() {


               if(!this.currentUID || !this.data.currentUser)
return;

                try {

                    const dataToSave = {
                       

                        inventory: this.data.inventory,
                        maintenance: this.data.maintenance,

                        sales: this.data.sales,
                        expenses: this.data.expenses,
                        customers: this.data.customers,

                        logs: this.data.logs,
                        settings: this.data.settings
                    };




                    await window.firebase.setDoc(
                        window.firebase.doc(
                            window.firebase.db, "users", this.currentUID
                        ),
                        dataToSave,
                        {
                            merge: true
                        }
                    );



                } catch (error) {

    console.error("Save Error:", error);

    this.notify(
        "حدث خطأ أثناء حفظ البيانات.",
        "danger"
    );

}
            }



HondaSystem.prototype.loadUserData = async function() {
                try {

                    const docRef = window.firebase.doc(
                        window.firebase.db,
                        "users",
                        this.currentUID
                    );

                    const docSnap = await window.firebase.getDoc(docRef);

                    if (docSnap.exists()) {

                        const data = docSnap.data();


                        this.data.currentUser = {
                            uid: data.uid,
                            name: data.name,
                            email: data.email,
                            phone: data.phone,
                            storeName: data.storeName,
                            gov: data.gov,
                            city: data.city,
 subscription: data.subscription || null

                        };


                        this.data.inventory = data.inventory || [];
                        this.data.maintenance = data.maintenance || [];

                        this.data.sales = data.sales || [];
                        this.data.expenses = data.expenses || [];
                        this.data.customers = data.customers || [];

                        this.data.logs = data.logs || [];

                        this.data.settings = data.settings || {
                           
                            theme: "dark"
                        };


                    } else {

    this.notify(
        "لم يتم العثور على بيانات هذا الحساب.",
        "warning"
    );

}

                } catch (error) {

    console.error("Load Error:", error);

    this.notify(
        "حدث خطأ أثناء تحميل البيانات.",
        "danger"
    );

}

            }
HondaSystem.prototype.watchUserStatus = function () {

    if (this.unsubscribeUserWatcher) {
        this.unsubscribeUserWatcher();
    }

    const ref = window.firebase.doc(
        window.firebase.db,
        "users",
        this.currentUID
    );

    this.unsubscribeUserWatcher =
        window.firebase.onSnapshot(

            ref,

            async (snap) => {

                if (!snap.exists()) return;

                const data = snap.data();

                this.data.currentUser.subscription =
                    data.subscription || null;

                const sub = this.checkSubscription();

               if (sub.reason === "blocked") {

    this.notify(
        "تم إيقاف الحساب بواسطة الإدارة",
        "danger"
    );

    if (this.unsubscribeUserWatcher) {
        this.unsubscribeUserWatcher();
        this.unsubscribeUserWatcher = null;
    }

    setTimeout(async () => {

        await window.firebase.signOut(
            window.firebase.auth
        );

    }, 1500);

}
else if (sub.reason === "expired") {

    this.readOnly = true;

    if (!this.expiredNotified) {

        this.expiredNotified = true;

        this.notify(
            "انتهى اشتراكك، البرنامج يعمل حالياً بوضع القراءة فقط.",
            "warning"
        );

    }

}
else {

    this.expiredNotified = false;

    if (this.readOnly) {

        this.readOnly = false;

        this.notify(
            "تم تجديد الاشتراك بنجاح.",
            "success"
        );

    }

}

            },

            (error) => {

                if (error.code === "permission-denied") {
                    return;
                }

                console.error(error);

            }

        );

};


            HondaSystem.prototype.checkSubscription = function () {

    const sub = this.data.currentUser?.subscription;

    // لا توجد بيانات اشتراك
    if (!sub) {
        return {
            valid: false,
            reason: "missing"
        };
    }

    // الحساب موقوف
    if (sub.isBlocked) {
        return {
            valid: false,
            reason: "blocked"
        };
    }

    // انتهاء الاشتراك
    if (new Date(sub.endDate) < new Date()) {
        return {
            valid: false,
            reason: "expired"
        };
    }

    // الاشتراك ساري
    return {
        valid: true,
        reason: "active"
    };

};



HondaSystem.prototype.canEdit = function () {

    if (!this.readOnly) {
        return true;
    }

    this.notify(
        "انتهى اشتراكك، البرنامج يعمل حالياً بوضع القراءة فقط.",
        "warning"
    );

    return false;

};
}