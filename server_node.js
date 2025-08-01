console.log('hi')


const http=require('http');
const {categories, products, productDetails}=require('./server/data')

// in http having createserver name of function inside this we use callback function but on browser which port number it has to be run on so we use another function name of listen()
// 1.here using single method only port number

// http.createServer((request,response)=>{
//     console.log('hello');
//     response.end('welcome to wscubetech')
// }).listen('3000');

// use whatever port number you wnt to ue you can use but remeber that not assign already anywhere
// define two variable in in callback function(to get value of request,to respond on browser)
// to see output on browser no need to run on terminal simply localhost:8000 type
// but hoe to inform that server is start or not so
// so we make callback function in listen(portnumber,callbackfunction) by divide work in two part
// 2.
const server=http.createServer((request,response)=>{

    // console.log(request);
    // pass request to browser
    //  console.log(request.url);
    //   console.log(request.method);
    // response.end('<h1>welcome to wscubetech</h1>')
    // you can also use tag here for basic website creation

if(request.url=='/'){
    response.end('server started');
}

else if(request.url=="/add-category"){
// const result={} we create this object
const result={
    '_status':true,  //either true or false
    '_message':'Category Add Sucessfully',
    '_data':'Data Here'  //for multiple response use array here
}
    response.end(JSON.stringify(result));

}

else if(request.url=="/view-category" && request.method=='POST'){
// const result={} we create this object

if(categories.length>0){

            const result={
                '_status':true,  //either true or false
                '_message':'Record found successfully ',
                '_data':categories  //for multiple response use array here
            }

 response.end(JSON.stringify(result));

}
    else{
        var result={
        '_status':false,  //either true or false
        '_message':'No Record found',
        '_data':categories //for multiple response use array here
    }
}

 response.end(JSON.stringify(result));
   

}
// in this case view-category api run only when it has post method but we use get method how to do direct
// in vscode having extension:thunderclient install it and open it,click on new Request put you url:localhost:8000/view-category then you get methods in dropdown select on which method you want to request
// like i want to request by post method then you can see your api butit not run on browser
else if(request.url=="/view-products"){
// const result={} we create this object

if(products.length>0){ //length only calculate in case of array not in object

            const result={
                '_status':true,  //either true or false
                '_message':'Record found successfully ',
                '_data':products  //for multiple response use array here
            }

 response.end(JSON.stringify(result));

}
    else{
        var result={
        '_status':false,  //either true or false
        '_message':'No Record found',
        '_data':products //for multiple response use array here
    }
}

 response.end(JSON.stringify(result));
   

}
else if(request.url=="/product-details"){
// const result={} we create this object
// console.log(productDetails);
if(productDetails!==''){ //length only calculate in case of array not in object

            const result={
                '_status':true,  //either true or false
                '_message':'Record found successfully ',
                '_data':productDetails //for multiple response use array here
            }

 response.end(JSON.stringify(result));

}
    else{
        var result={
        '_status':false,  //either true or false
        '_message':'No Record found',
        '_data':productDetails //for multiple response use array here
    }
}

 response.end(JSON.stringify(result));
   

}
else{
    response.end('404 Not Found!'); //in nodejs we use end method and in express js we use send method
}
});

// here you notice as many api you want to create youhave mention in if else condition what if we have to create 50 apis isit possible
// but api response must be in proper json format
// response key name must be same
server.listen(8000,()=>{

console.log('server is working fine!');

})


// when you hit url you can see all the background  runing process you can see on terminal:
// http://localhost:8000/
// request.url
// request.method
// after that hit url on browser you can see on terminal two things that is GET(THIS IS OUR METHOD because we hit fro browser)
// /  (THIS IS OUR URL)


// api never called on localhost:8000

// as you can notice that if we want to add any api you must have to mention inside if else condition so its not possible to create or view particular api from buzz code for 100s of api(hard searching) so 
// in company we dividee our work by creating separate files of particular api for that we have to use express js


// expreess js:
//  framework of node js which makes our easy and smooth
// used to design single-pageXOffset,multiple pageXOffset,and hybrid web application
// in node js we use if else method for routing but here in express it provide table method of routing defines routiong table used to perform different action based on http method and url
// allows to dynamically render html pages base on passing arguments to templates
// asynchronous and single threaded & provide mvc like structure,robust api makes routing easy

// model view Controller(systematic format to reduce node js if else routing problem)

// const express=require('express');
// const app=express(); //to make it executable

// app.get("",(request,response)=>{
//     response.send("welcome to wscube tech");
// });
// app.listen(5000);


// to use express js first of you have to install it