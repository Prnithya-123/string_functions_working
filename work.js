function stringFunctionsWorking() {
      const str = document.getElementById("string").value;
      //length
      document.getElementById("length").textContent = str.length;
      //UpperCase and LowerCase
      document.getElementById("upperCase").textContent = str.toUpperCase();
      document.getElementById("lowerCase").textContent = str.toLowerCase();
      //Middle Chatracter
      let length=str.length;
      let middleChar="";
      if(length==0)
        middleChar="";
    else if(length%2==0){
        const m1=(length/2)-1;
        const m2=length/2;
        middleChar=str[m1]+str[m2];
    }
    else{
        const m=(length-1)/2;
        middleChar=str[m];
    }

    document.getElementById("middleCharacter").textContent =middleChar;
    //words count
     const words = str.trim().split(/\s+/).filter(Boolean);
      document.getElementById('totalWords').textContent = words.length;

      //vowels and consonants
      let vowels=0;
      let consonants=0;
       for (let chr of str.toLowerCase()) {
                if (chr >= 'a' && chr <= 'z')
      if( chr==='a'||chr==='e'||chr==="i"||chr==='o'||chr==='u'||chr==='A'||chr==='E'||chr==="I"||chr==='O'||chr==='U')
      {
         vowels++;
      }
      else{
        consonants++;
      }
    }
     document.getElementById("vowelsCount").textContent=vowels;
     document.getElementById("Consonant").textContent=consonants;

     //camel case
     let camelCase = "";
     let wordss = str.trim().split(" ");

if (wordss.length > 0) {
  camelCase = words[0].toLowerCase();

  for (let i = 1; i < words.length; i++) {
    let word = wordss[i];
    if (word !== "") {
      camelCase += word[0].toUpperCase() + word.slice(1).toLowerCase();
    }
  }
}

document.getElementById("camelCase").textContent = camelCase;

    }