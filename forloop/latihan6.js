const nilai = [95, 82, 74, 63, 40];
for(let i = 0; i < nilai.length; i++){
    if(nilai[i] >= 90){
        console.log(`${nilai[i]} --> A`)
    }
    else if(nilai[i] >= 80){
        console.log(`${nilai[i]} --> B`)
    }
    else if(nilai[i] >= 70){
        console.log(`${nilai[i]} --> C`)
    }
    else if(nilai[i] >= 60){
        console.log(`${nilai[i]} --> D`)
    }
    else{
        console.log(`${nilai[i]} --> E`)
    }
}