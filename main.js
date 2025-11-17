let wrapper = document.getElementById('wrapper');
let form = document.querySelector('#myForm');
let title = document.querySelector('#title');
let description = document.querySelector('#description');
let image_url = document.querySelector('#image_url');
let category = document.querySelector('#category');
let condition = document.querySelector('#condition');

let regex = /^https:\/\//;

form.addEventListener('submit', (e) => {
    e.preventDefault();
    let inputs = [title, description, image_url, category, condition];
    inputs.forEach(input => {
        if(input.value.trim() === '') {
            input.classList.add('border-red-500');
            input.classList.remove('border-sky-400');
        } else {
            input.classList.remove('border-red-500');
            input.classList.add('border-sky-400');
        }
    });
    if(regex.test(image_url.value)){
        postData()
    }else{
        image_url.classList.add('border-red-500');
        alert("Url doesn't exist");
    }
})

async function postData() {
    try{
        let res = await fetch('https://effective-mobile.duckdns.org/api/ads/',{
            method: 'POST',
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                title: title.value,
                description: description.value,
                image_url: image_url.value,
                category: category.value,
                condition: condition.value,
            })
        });
        let data = await res.json();
        console.log(data.results)

        if(res.status === 200 || res.status === 201) {
            getData()
        }
    }catch(err){
        console.log(err)
    }
}

async function getData(){
    let loader = true
    try{
        if(loader === true){
            wrapper.innerHTML = `<p>Loading...</p>`
        }
        let res = await fetch("https://effective-mobile.duckdns.org/api/ads/?category=clothing",{method: "GET",})
        let data = await res.json();
        console.log(data.results)
        render(data.results,wrapper)
        title.value = "";
        description.value = "";
        image_url.value = "";
        category.value = "";
        condition.value = "";
    }catch(err){
        console.log(err)
    }finally{
        loader = false
        console.log(`Loader is ${loader}`)
    }
}

function render(response,box){
    box.innerHTML = "";
    response.forEach(item => {
        let div = document.createElement('div');
        div.innerHTML = `
        <img class="m-auto w-[300px] rounded-t-xl" src="${item.image_url}" alt="${item.image_url}">
        <div class="flex gap-1 justify-center my-3">
            <p class="rounded-[8px] bg-yellow-400 p-[1px]">${item.category}</p>
            <p class="rounded-[8px] bg-green-700 p-[1px]">${item.condition}</p>
        </div>
        <div class="px-5">
            <p class="font-roboto font-bold text-[24px]">${item.title}</p>
            <p>${item.description}</p>
        </div>
        `
        div.classList.add('p-2','shadow-2xl','w-auto','rounded-xl','border','border-gray-200','bg-white')
        box.appendChild(div);
    })
}
getData()