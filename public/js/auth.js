 window.firebase.onAuthStateChanged(
    window.firebase.auth,
    async (user) => {
      
const sidebar = document.querySelector(".honda-sidebar");

        const auth = document.getElementById("auth-section");
        const app = document.getElementById("main-app");

        // لا يوجد مستخدم
       if (!user) {
    app.style.display = "none";
    sidebar.style.display = "none";

    auth.style.display = "flex";
    document.body.style.visibility = "visible";
    return;
}

        // أثناء إنشاء الحساب لا نتدخل
        if (hondaApp.isRegistering) {
            document.body.style.visibility = "visible";
            return;
        }

       try {


    // البريد غير مفعل
    if (!user.emailVerified) {
        if (this.unsubscribeUserWatcher) {
    this.unsubscribeUserWatcher();
    this.unsubscribeUserWatcher = null;
}
        await window.firebase.signOut(window.firebase.auth);
        document.body.style.visibility = "visible";
        return;
    }

    // تحميل بيانات المستخدم
    hondaApp.currentUID = user.uid;

    await hondaApp.loadUserData();
  
    hondaApp.watchUserStatus();
const sub = hondaApp.checkSubscription();


// الاشتراك منتهي
if (sub.reason === "expired") {

    hondaApp.readOnly = true;

   

} else {

    hondaApp.readOnly = false;

}

hondaApp.readOnly = !sub.valid;
if (window.azkarManager) {
    window.azkarManager.start();
}
await hondaApp.checkAuthStatus();

if (!sub.valid) {
   



    if (sub.reason === "expired") {

        hondaApp.readOnly = true;

       

    }

}

auth.style.display = "none";
sidebar.style.display = "block";
app.style.display = "flex";

hondaApp.renderAll();

const home = document.querySelector(
    '.nav-item[data-page="home-page"]'
);

if (home) {
    requestAnimationFrame(() => {
        hondaApp.switchPage(home);
    });
}

document.body.style.visibility = "visible";


} catch (error) {

   
if (this.unsubscribeUserWatcher) {
    this.unsubscribeUserWatcher();
    this.unsubscribeUserWatcher = null;
}
    await window.firebase.signOut(window.firebase.auth);

   auth.style.display = "flex";
app.style.display = "none";
sidebar.style.display = "none";

    hondaApp.notify(
        "حدث خطأ أثناء تحميل بيانات الحساب.",
        "danger"
    );

}




    }






);

export function initAuth(HondaSystem) {

HondaSystem.prototype.handleLogin = async function () {

    const email = document.getElementById("login-email").value.trim();
    const password = document.getElementById("login-pass").value;

    if (!email || !password) {
        this.notify(
            "يرجى إدخال البريد الإلكتروني وكلمة المرور.",
            "danger"
        );
        return;
    }

    try {

        const userCredential =
            await window.firebase.signInWithEmailAndPassword(
                window.firebase.auth,
                email,
                password
            );

      const user = userCredential.user;

const docRef = window.firebase.doc(
    window.firebase.db,
    "users",
    user.uid
);

const docSnap = await window.firebase.getDoc(docRef);

const data = docSnap.data();

if (data.subscription?.isBlocked) {

    this.notify(
        "تم إيقاف الحساب بواسطة الإدارة",
        "danger"
    );
if (this.unsubscribeUserWatcher) {
    this.unsubscribeUserWatcher();
    this.unsubscribeUserWatcher = null;
}
    await window.firebase.signOut(window.firebase.auth);

    return;
}


        if (!user.emailVerified) {

            this.notify(
                "يجب تفعيل البريد الإلكتروني أولاً.",
                "danger"
            );
if (this.unsubscribeUserWatcher) {
    this.unsubscribeUserWatcher();
    this.unsubscribeUserWatcher = null;
}
            await window.firebase.signOut(window.firebase.auth);

            return;
        }

        // لا تحمل البيانات هنا.
        // onAuthStateChanged هو المسؤول عن ذلك.

    } catch (error) {


        switch (error.code) {

            case "auth/invalid-credential":
            case "auth/wrong-password":
            case "auth/user-not-found":
                this.notify(
                    "البريد الإلكتروني أو كلمة المرور غير صحيحة.",
                    "danger"
                );
                break;

            case "auth/too-many-requests":
                this.notify(
                    "تمت محاولات كثيرة، حاول مرة أخرى بعد قليل.",
                    "danger"
                );
                break;

            default:
                this.notify(
                    "حدث خطأ أثناء تسجيل الدخول.",
                    "danger"
                );

        }

    }


    
}
 
HondaSystem.prototype.handleRegister = async function () {

    const phone = document.getElementById("reg-phone").value.trim();
    const name = document.getElementById("reg-name").value.trim();
    const store = document.getElementById("reg-store").value.trim();
    const gov = document.getElementById("reg-gov").value;
    const city = document.getElementById("reg-city").value.trim();
    const email = document.getElementById("reg-email").value.trim();
    const pass = document.getElementById("reg-pass").value;

    if (!phone || !name || !store || !gov || !city || !email || !pass) {
        this.notify(
            "يرجى استكمال جميع البيانات.",
            "danger"
        );
        return;
    }

    try {

        this.isRegistering = true;

        // إنشاء الحساب
        const userCredential =
            await window.firebase.createUserWithEmailAndPassword(
                window.firebase.auth,
                email,
                pass
            );

        const user = userCredential.user;



        const now = new Date();

const trialEnd = new Date(
    now.getTime() + (3 * 24 * 60 * 60 * 1000)
);
        // حفظ بيانات المستخدم
        await window.firebase.setDoc(
            window.firebase.doc(
                window.firebase.db,
                "users",
                user.uid
               
            ),
            {
                uid: user.uid,
                 role: "user",
                name,
                phone,
                email,
                storeName: store,
                gov,
                city,

                inventory: [],
                maintenance: [],
                sales: [],
                expenses: [],
                customers: [],
                logs: [],

                settings: {
                  
                    theme: "dark"
                },
                subscription: {

    plan: "trial",

    status: "active",

    isBlocked: false,

    startDate: now.toISOString(),

    endDate: trialEnd.toISOString(),

    trialDays: 3

},

                createdAt: new Date().toISOString()
            }
        );

        // إرسال رسالة التفعيل
        await window.firebase.sendEmailVerification(user);

        // رسالة النجاح
        this.notify(
            "✅ تم إنشاء الحساب بنجاح، تم إرسال رسالة التفعيل إلى بريدك الإلكتروني.",
            "success"
        );

        // انتظار حتى يرى المستخدم الرسالة
        await new Promise(resolve => setTimeout(resolve, 700));

        // انتهاء عملية التسجيل
        this.isRegistering = false;

        // تسجيل الخروج
        if (this.unsubscribeUserWatcher) {
    this.unsubscribeUserWatcher();
    this.unsubscribeUserWatcher = null;
}
        await window.firebase.signOut(window.firebase.auth);

        // التحويل لتسجيل الدخول
        document.getElementById("go-to-login").click();

    } catch (error) {

        this.isRegistering = false;

       
        switch (error.code) {

            case "auth/email-already-in-use":
                this.notify(
                    "هذا البريد مستخدم بالفعل، قم بتسجيل الدخول.",
                    "danger"
                );
                document.getElementById("go-to-login").click();
                break;

            case "auth/invalid-email":
                this.notify(
                    "البريد الإلكتروني غير صحيح.",
                    "danger"
                );
                break;

            case "auth/weak-password":
                this.notify(
                    "كلمة المرور يجب أن تكون 6 أحرف على الأقل.",
                    "danger"
                );
                break;

            default:
                this.notify(
                    "حدث خطأ أثناء إنشاء الحساب.",
                    "danger"
                       );
                break;
        }   // <-- يقفل switch

    }   // <-- يقفل catch

};      // <-- يقفل handleRegister

}       // <