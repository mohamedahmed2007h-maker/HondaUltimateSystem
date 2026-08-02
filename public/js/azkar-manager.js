class AzkarManager{

    constructor(){

        this.toast=document.getElementById("azkar-toast");

        this.icon=document.getElementById("azkar-icon");

        this.text=document.getElementById("azkar-text");

        this.close=document.getElementById("azkar-close");

        this.progress=document.getElementById("azkar-progress");

        this.duration = 10000; // 10 ثواني

this.interval = 300000;

this.queues = {
    ayah: [],
    salawat: [],
    zekr: [],
    istighfar: [],
    dua: []
};

this.order = [
    "ayah",
    "salawat",
    "zekr",
    "istighfar",
    "dua"
];
this.currentType = 0;

        this.timer=null;
        this.close.onclick=()=>this.hide();

    }

   shuffle(type){

    this.queues[type] = AZKAR
        .filter(item => item.type === type)
        .sort(() => Math.random() - .5);

}

   next(){

    const type = this.order[this.currentType];

    if(this.queues[type].length === 0){

        this.shuffle(type);

    }

    const item = this.queues[type].pop();

    this.currentType++;

    if(this.currentType >= this.order.length){

        this.currentType = 0;

    }

    return item;

}

    show(){

        const item=this.next();

        this.icon.textContent=item.icon;

        this.text.textContent=item.text;

        this.toast.classList.add("show");

        this.progress.style.transition="none";

        this.progress.style.transform="scaleX(1)";

        requestAnimationFrame(()=>{

            this.progress.style.transition=`transform ${this.duration}ms linear`;

            this.progress.style.transform="scaleX(0)";

        });

        clearTimeout(this.timer);

        this.timer=setTimeout(()=>{

            this.hide();

        },this.duration);

    }

    hide(){

        this.toast.classList.remove("show");

    }

  start() {

    if (this.intervalId) return;

    this.show();

    this.intervalId = setInterval(() => {
        this.show();
    }, this.interval);

}   // <-- القوس ده كان ناقص

stop() {

    clearInterval(this.intervalId);
    clearTimeout(this.timer);

    this.intervalId = null;

    this.hide();

}
}


const azkarManager = new AzkarManager();
window.azkarManager = azkarManager;