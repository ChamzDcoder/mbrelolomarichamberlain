let serviceCard =[{
    serviceName: "web development",
    basePrice: 200,
    discount: 10,
    image: "./assets/img/web_development.jpg",

    totalPrice: function() {
        return this.basePrice * this.discount/100;

    }},
    {
    serviceName: "UI design",
    basePrice: 300,
    discount: 10,
    image: "./assets/img/web_development.jpg",

    totalPrice: function() {
        return this.basePrice * this.discount/100;}, 
    
    },
    
    {
    serviceName: "UI design",
    basePrice: 300,
    discount: 10,
    image: "./assets/img/web_development.jpg",

    totalPrice: function() {
        return this.basePrice * this.discount/100;}, 
    
    }];

    let cards = document.getElementById(services);
    cards.forEach= ((cards, index)=> {
        let cards = document.getElementById(div);
        cards.ClassName = "col-12 col-md-6 col-lg-4";
        cards.innerHtml =`<div class="card">
            <img src="${service.image}" class="img-fluid card-img-top">
            
            
        </div>`
    })