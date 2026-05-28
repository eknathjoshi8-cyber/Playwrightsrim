    let rajkumar_age = 25;
    let rj_will_go= rajkumar_age >= 25 ? "rajkumar will goa":"no goa";
    console.log(rj_will_go);

    //wihile doing api test

    let actualstatuscode = 200;
    let expectedstatuscode = 200;
    let status = actualstatuscode === expectedstatuscode ? "test passed":"test failed";
    console.log(status);    

    let environment = "stagging"; 
    let baseurl=environment==="prod"?"https://www.google.com":"https://www.stagginggoogle.com";
    console.log(baseurl);


   let age_eknath=45;
   let eknath_drink=age_eknath>=60? (age_eknath>=50?"drinks":"no drinks"):"drink water";
   console.log(eknath_drink);