let iframe = document.querySelector('iframe');
let css = document.querySelector('#css');
let js = document.querySelector('#js');
let b = document.querySelector('button');
let ht = document.querySelector('#html')

let htmlVal, cssVal, jsVal;
// let html = CodeMirror.fromTextArea(ht,{
//     lineNumber: true,
//     mode: "htmlmixed",
//     theme: "dracula"
// });
b.addEventListener('click', ()=>{
    htmlVal = html.value;
    cssVal = '<style>'+css.value+'<\/style>';
    jsVal = '<script>'+js.value+'<\/script>';
    iframe.srcdoc = htmlVal+cssVal+jsVal;
});