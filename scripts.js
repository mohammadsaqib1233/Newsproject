var h1 = document.querySelector("h1");
var input = document.querySelector("input");
var search = document.querySelector("#search");
var box = document.querySelector(".box");

const apikey = 'e0d3e5eb548244a1ad47d897a9ee6d37';

async function fetchData(search) {
    try {

        const Api_Url = `https://newsapi.org/v2/top-headlines?country=us&pageSize=10&apikey=${apikey}`;

        const res = await fetch(Api_Url);
        const data = await res.json();
        // console.log(data);

        return (data.articles)


    } catch (error) {
        console.error("Error Fetching Random News", error)
        return []
    }
}


search.addEventListener("click", async () => {
    var newsquery = input.value.trim();
    if (newsquery !== "") {
        try {

            const articls = await fetchNewsQuery(newsquery)
            displayData(articls)

        } catch (error) {

            console.error("Error Fetching Data", error);
            return []
        }

    } else {
        displayData(articles)
    }
})


async function fetchNewsQuery(newsquery) {
    try {
        const Api_Url = `https://newsapi.org/v2/everything?q=${newsquery}&pageSize=10&apikey=${apikey}`;
        const res = await fetch(Api_Url);
        const data = await res.json();
        console.log(data.articles);
        return (data.articles);


    } catch (error) {
        console.error("Error Fetching News", error);
        return []
    }

}


function displayData(articles) {

    box.innerHTML = "";
    articles.forEach((elem) => {

        const card = document.createElement("div");
        card.classList.add("card");

        const img = document.createElement("img");
        img.src = elem.urlToImage
        img.alt = elem.title

        const title = document.createElement("h1");
        const trunktitle = elem.title.length > 25 ?
            elem.title.slice(0, 30) + "...." : elem.title;
        title.textContent = trunktitle;

        const des = document.createElement("p");
        const trunkdes = elem.description.length > 100 ?
            elem.description.slice(0, 100) + "..." : elem.description;
        des.textContent = trunkdes;



        card.appendChild(img)
        card.appendChild(title)
        card.appendChild(des);
        card.addEventListener("click", function () {
            window.open(elem.url, "_blank")

        })
        box.appendChild(card);
    });
}



(async () => {
    try {
        const articles = await fetchData();
        displayData(articles)
    } catch (error) {
        console.error("Error Fetching News Error", error);
    }
})()
