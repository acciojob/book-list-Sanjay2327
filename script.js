//your JS code here. If required.
const title = document.getElementById("title");
const author = document.getElementById("author");
const isbn = document.getElementById("isbn");
const submit = document.getElementById("submit");
const table = document.getElementById("table") ;
const list = document.getElementById("book-list") ;
const form = document.getElementsByClass("form-group") ;


table.addEventListener("click" , function (e) {
    if(e.target.classList.contains("delete")){
        e.target.closest("tr").remove();
    };
});

function add(e) {
    e.preventDefault() ;
    table.innerHTML +=
          `<tr>
                <td>${title.value}</td>
                <td>${author.value}</td>
                <td>${isbn.value}</td>
                <td><button  class="btn btn-danger btn-sm delete">X</button></td>
            </tr>`
}

form-group.addEventListener("submit", add) ;

