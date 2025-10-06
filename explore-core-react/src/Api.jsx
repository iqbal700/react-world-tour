

// Two method of fetching 

// =-= 01 =-= 

fetch("https://openapi.programming-hero.com/api/plants")
    .then ( res => res.json())
        .then ( data => console.log(data))

// =-= 02 =-= 

const loadData = async () => {
    const res = await fetch("https://openapi.programming-hero.com/api/plants");
    const data = res.json();
    return data;
}

loadData()