let Name="Khushi"
let rollno=097
let address={State:"up",City:"meerut"}


//conversion need is that you want all in perfect format

if(Name.isnull){
    console.log("undefined")

}
else{
    console.log("valid NAME"+ String(Name))
}

if(Number(rollno)>0 & Number(rollno)<141){
    console.log("valid rollno accd to section b"+ Number(rollno))
}

else{
    console.log("invalid range")
}


console.table({Name,rollno,address})


