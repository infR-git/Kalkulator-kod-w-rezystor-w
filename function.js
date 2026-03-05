
function showMenu1(){
    document.getElementById('value1').style.display = 'block';
    }
    
    function readValue1(){
    
    var a = document.getElementById('value1').value;
    
    if(a==0){
    document.getElementById('belt1').style.backgroundColor='black';
    }
    else if(a==1){
    document.getElementById('belt1').style.backgroundColor='brown';
    }
    else if(a==2){
    document.getElementById('belt1').style.backgroundColor='red';
    }
    else if(a==3){
    document.getElementById('belt1').style.backgroundColor='orange';
    }
    else if(a==4){
    document.getElementById('belt1').style.backgroundColor='yellow';
    }
    else if(a==5){
    document.getElementById('belt1').style.backgroundColor='green';
    }
    else if(a==6){
    document.getElementById('belt1').style.backgroundColor='blue';
    }
    else if(a==7){
    document.getElementById('belt1').style.backgroundColor='violet';
    }
    else if(a==8){
    document.getElementById('belt1').style.backgroundColor='gray';
    }
    else if(a==9){
    document.getElementById('belt1').style.backgroundColor='white';
    }
    
    document.getElementById('value1').style.display='none';
    
    }
