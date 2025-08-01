var api_key='10724382373';
exports.validation=((request,response,next)=>{
if(request.query.api_key|| request.query.api_key=='');
    //to get value from url that you added we have written request.query & you will found response

    if(request.query.api_key==undefined){
       var result={
           '_status':false,  //either true or false
           '_message':'invalid key',
           '_data':[] //for multiple response use array here
       } 
       response.send(result) 
    }
    else if(request.query.api_key!=api_key){
            var result={
           '_status':false,  //either true or false
           '_message':'invalid key',
           '_data':[] //for multiple response use array here
       } 
       response.send(result);
        
    }else{
       next();
    }
})