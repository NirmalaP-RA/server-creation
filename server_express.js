const express=require('express'); //added express package
const { categories } = require('./server/data');
const { validation } = require('./middleware');

const app=express(); //to make it executable function server create automatically

const route=express.Router(); //this function usee for routing in express js where you want to use middleware
route.use(validation);

// here we(developer) pass key to access api
var api_key='10724382373'; //supose your api address is this ans user pass key value in url is http://localhost:5000/view-category/api_key=123456
//if you want to add multiple parameter init then you can add it by using & operator ex:http://localhost:5000/view-category/api_key=123456&code=hello

app.get("/",(request,response)=>{ //method used get("url",()=>{})
    // here app variable come from express js
    
    response.send("wellcome");
});
route.post("/view-category",validation,(request,response)=>{ //method used get("url",()=>{})
    //*means any url
//  if(request.query.api_key|| request.query.api_key=='');
//     //to get value from url that you added we have written request.query & you will found response

//     if(request.query.api_key==undefined){
//        var result={
//            '_status':false,  //either true or false
//            '_message':'invalid key',
//            '_data':[] //for multiple response use array here
//        }  
//     }
//     else{
//         if(request.query.api_key!=api_key){
//             var result={
//            '_status':false,  //either true or false
//            '_message':'invalid key',
//            '_data':[] //for multiple response use array here
//        } 
//        response.send(result);
//         }
//     }
   if(categories.length>0){
   
               const result={
                   '_status':true,  //either true or false
                   '_message':'Record found successfully ',
                   '_data':categories  //for multiple response use array here
               }
    response.send(result)
    // response.send(JSON.stringify(result));
   
   }
       else{
           var result={
           '_status':false,  //either true or false
           '_message':'No Record found',
           '_data':categories //for multiple response use array here
       }
   }
   
    // response.send(JSON.stringify(result)); //in express js you dont need to apply json.stringify
      
   response.send(result)
   }

);

// app.post("*",(request,response)=>{ //method used get("url",()=>{})
//     //*means any url
    
//     response.send("404 api not found");
// });

app.use('/',route); //mandatory to tell use route
app.listen(5000,()=>{
    console.log('server is working fine');
});




// use thunder client and request from vscode extension and put url 

// if you want to check user logged in or not
// middleeware only use in express js
// middleware is used on routing ,middleware function that can access and modify the request and response object in an express application
// they can add functionality to n application, such as logging,authentication and error handling

// types:application level middlewar(to pass functionin each api to access on function calling at multiple api),routng level middlware

// route=express.Router();
// route.use(validation);
// server.use('/',route);



// what if we have to add thse condition in 50 api thn it also become so complex during any updation  so uch time consuming
//so to reduce this problem create here middleware and call it you have to define three parameters in api