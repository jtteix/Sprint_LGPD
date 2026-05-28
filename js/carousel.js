class Carousel {
    static _sequence = 0;
    static _size = 0;
    static _interval = null;

    constructor(image, title, url) {
        this.Image = image;
        this.Title = title;
        this.Url = url;
    }

    static Start(arr) {
        if (arr && arr.length > 0) {
            carouselArr = arr; 
            Carousel._sequence = 0;
            Carousel._size = arr.length;
            
            Carousel.Render(); 
            Carousel.configurarTemporizador(); 
        }
    }

    
    static configurarTemporizador() {
        if (Carousel._interval) {
            clearInterval(Carousel._interval);
        }
        Carousel._interval = setInterval(function() {
            Carousel.MudarSlide(1); 
        }, 3000);
    }

   
    static MudarSlide(direcao) {
        Carousel._sequence += direcao;

        if (Carousel._sequence >= Carousel._size) {
            Carousel._sequence = 0;
        }
        if (Carousel._sequence < 0) {
            Carousel._sequence = Carousel._size - 1;
        }

        Carousel.Render();
        Carousel.configurarTemporizador();
    }

    
    static Render() {
        const divCarousel = document.getElementById("carousel");
        const divTitle = document.getElementById("carousel-title");

        
        let item = carouselArr[Carousel._sequence];

        if (!item) return;

        
        divCarousel.innerHTML = `
            <a href="${item.Url}" id="link-carousel" style="display: block; cursor: pointer;">
                <img src="img/${item.Image}" id="img-renderizada">
            </a>
        `;

       
        const img = document.getElementById("img-renderizada");
        if (img) {
            img.style.width = "100%";
            img.style.maxWidth = "1200px";
            img.style.height = "auto";
            img.style.display = "block";
            img.style.margin = "0 auto";
            img.style.borderRadius = "15px";
        }

        
        divTitle.style.position = "relative";
        divTitle.style.marginTop = "100px"; 
        divTitle.style.textAlign = "center";
        divTitle.innerHTML = `
            <a href="${item.Url}" style="text-decoration: none; color: #003478; font-weight: bold; font-size: 1.4rem; display: block;">
                ${item.Title}
            </a>
        `;
    }
}


let carouselArr = [];

window.addEventListener("DOMContentLoaded", () => {
    const btnAnterior = document.getElementById("anterior");
    const btnProximo = document.getElementById("proximo");

    if (btnAnterior) {
        btnAnterior.addEventListener("click", function() {
            Carousel.MudarSlide(-1); 
        });
    }

    if (btnProximo) {
        btnProximo.addEventListener("click", function() {
            Carousel.MudarSlide(1); 
        });
    }
});