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
    let isValid = true;

    inputs.forEach(input => {
        if(input.value.trim() === '') {
            input.classList.add('border-red-500');
            input.classList.remove('border-sky-400');
            isValid = false;
        } else {
            input.classList.remove('border-red-500');
            input.classList.add('border-sky-400');
        }
    });

    if(!isValid) {
        alert("Please fill all fields");
        return;
    }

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
    try{
        wrapper.innerHTML = `<p>Loading...</p>`
        let res = await fetch("https://effective-mobile.duckdns.org/api/ads/",{method: "GET",})
        let data = await res.json();
        console.log(data.results)
        render(data.results,wrapper)
        title.value = "";
        description.value = "";
        image_url.value = "";
        category.value = "";
        condition.value = "";
    }catch(err) {
        console.log(err)
    }
}

function render(response,box){
    box.innerHTML = "";
    response.forEach(item => {
        let div = document.createElement('div');
        div.innerHTML = `
        <img class="m-auto w-[300px] rounded-t-xl" src="${item.image_url}" alt="${item.image_url}">
        <div class="flex gap-1 justify-center my-3">
            <p class="rounded-[8px] bg-orange-500 p-[1px]">${item.category}</p>
            <p class="rounded-[8px] bg-green-700 p-[1px]">${item.condition}</p>
        </div>
        <div class="px-5">
            <p class="font-roboto font-bold text-[24px]">${item.title}</p>
            <p class="max-w-[300px]">${item.description}</p>
        </div>
        <div class="flex justify-center gap-2 my-3">
            <button id="${item.id}" class="rounded-[8px] bg-red-700 px-4 py-1 btn__delete">Delete</button>
            <button id="${item.id}" class="rounded-[8px] bg-yellow-400 px-4 py-1 btn__edit">Edit</button>
        </div>
        `
        div.classList.add('p-2','shadow-2xl','w-auto','rounded-xl','border','border-gray-200','bg-white','transform','transition','duration-[.3s]','ease-out','hover:cursor-pointer','hover:translate-y-[-10px]','hover:scale-[1.01]','hover:shadow-lg','hover:shadow-gray-500/50')
        box.appendChild(div);

        let delete__btns = div.querySelectorAll('.btn__delete');
        delete__btns.forEach(btn => {
            btn.addEventListener('click', () => {
                deleteRender(btn.getAttribute('id'));
            })
        })
        let edit__btns = div.querySelectorAll('.btn__edit');
        edit__btns.forEach(btn => {
            btn.addEventListener('click', () => {
                editRender(btn.getAttribute('id'));
            })
        })
    })
}

async function deleteRender(id){
    let res = await fetch(`https://effective-mobile.duckdns.org/api/ads/${id}/`,{method: "DELETE"})
    if(res.ok) {
        alert('Successfully deleted');
        getData()
    }else{
        alert('Error deleting');
    }
}
async function editRender(id){
    let res = await fetch(`https://effective-mobile.duckdns.org/api/ads/${id}/`)
    let data = await res.json();

    title.value = data.title;
    description.value = data.description;
    image_url.value = data.image_url;
    category.value = data.category;
    condition.value = data.condition;
}
getData()