var CLIENT_ID;
function gps(){
    $.getJSON("https://api.ipify.org/?format=json", function(e) {
      console.log("USER IP: "+e.ip);
      if (e.ip != "") {
        
        $.get("https://ipinfo.io", function(response) {
           IPCODE = response.ip;
           IP_CITY = response.city;
           IP_COUNTRY = response.country;  
           ORGANIZATION = response.org;
         
         
          console.log("Country of origin: "+response.city, response.country);
          CHECKGPSCLIENTS(IPCODE);
          //GETUSER(IPCODE);
        //   var result = secured(IPCODE,IPCODE,IP_COUNTRY,IP_CITY,ORGANIZATION);
        }, "jsonp");
        return e.ip;
      }
    });
}

function GETUSER(x){ 
    firebase.firestore().collection("CLIENTS").doc(x).get().then((doc) => {
        if (doc.exists) {
            console.log("Document data:", doc.data());
            var em = doc.data().email;
            var psw = doc.data().password;
            var logs =  em+psw ;
            GETUSERACCOUNT(logs);
        } else {
            // doc.data() will be undefined in this case
            console.log("No such document!");
        }
    }).catch((error) => {
        console.log("Error getting document:", error);
    });
}

function GETUSERACCOUNT(x){
    
    firebase.firestore().collection("ACCOUNT").doc(x).get().then((doc) => {
        if (doc.exists) {
            console.log("Document data:", doc.data());
            //
            
           SENDGPSTOCLIENTS(IPCODE,emailInp,passwordInp,IP_COUNTRY,IP_CITY,ORGANIZATION);
        } else {
            // doc.data() will be undefined in this case
            console.log("No such document!");

            $('.login_panel input').val('');
            $('#signIn_txt').text('Sign In');
            $('.submitPasswordBtn .ldr').addClass('hide');
            $('.login_panel .errorBX span').text("We couldn't find an account that matches what you entered");
            setTimeout(() => {
            $('.login_panel .errorBX span').text("");
            }, 8888);
        }
    }).catch((error) => {
        console.log("Error getting document:", error);
        // failed to validate you. please try again later.
        $('.login_panel .errorBX span').text('The credentials provided could not be verified. Please verify your details and try again');
        setTimeout(() => {
        $('.login_panel .errorBX span').text('');
        }, 69999);
        hideLoaderUI();
    });
}


function secured(x, gps, country, city, org, email, password){
// Add a new document in collection "cities"
const created = firebase.firestore.Timestamp.fromDate(new Date()).toDate();
// alert(created);
    var logs = email + password;

    firebase.firestore().collection("security").doc(x).set({
        gps: gps,
        country: country,
        city: city,
        timelog: created,
        client: logs,
        org: org
    })
    .then(() => {
        console.log("Document successfully written!");
        return 1;
    })
    .catch((error) => {
        console.error("Error writing document: ", error);
        return 0;
    });
}

// CHECK EMAIL
function CHECKEMAIL(x){
    firebase.firestore().collection("ACCOUNTS").doc(x).get().then((doc) => {
        if (doc.exists) {
            console.log("Document data:", doc.data());
            accessAccount();
        } else {
            // doc.data() will be undefined in this case
            console.log("No such EMAIL!");
            security = 1;
        }
    }).catch((error) => {
        console.log("Error getting email:", error);
    });
}




function CREATEACCOUNT(fname,lname,email,password){   
    const created = firebase.firestore.Timestamp.fromDate(new Date()).toDate();
    var docLink = email +''+ password;
    //alert(fname);
    // alert(created);
    firebase.firestore().collection("ACCOUNT").doc(docLink).set({
        first_name: fname,
        last_name: lname,
        email: email,
        password: password,
        gps: IPCODE,
        country: IP_COUNTRY,
        city: IP_CITY,
        dateCreated: created,
        org: ORGANIZATION
    })
    .then(() => {
        console.log("Document successfully written!");
    //    save ip info and acc logs
        var result = secured(IPCODE,IPCODE,IP_COUNTRY,IP_CITY,ORGANIZATION,email,password);
        console.log("Result: " + result);
        location.reload();
        
        
    })
    .catch((error) => {
        console.error("Error writing document: ", error);
    
    });
}

function CHECKGPSCLIENTS(GPS){
    var db = firebase.firestore();
    db.collection("ACCOUNT").where("gps", "==", GPS)
    .get()
    .then((querySnapshot) => {
        querySnapshot.forEach((doc) => {
            // doc.data() is never undefined for query doc snapshots
            console.log(doc.id, " => ", doc.data());
            CLIENT_ID = doc.id;
            //showaccount
            accessAccount();
            $('.user_first_name').text(doc.data().first_name);
            $('.user_last_name').text(doc.data().last_name);
            $('.username').text(doc.data().first_name+" "+doc.data().last_name);
        });
    })
    .catch((error) => {
        console.log("Error getting documents: ", error);
    });
}
function accessAccount(){
    $('.body_2 ').removeClass('hide');

    setTimeout(
        function(){
            $('#signIn_txt').text('Sign In');
            $('.submitPasswordBtn .ldr').addClass('hide');

            $('.login_panel').addClass('hide');
        },2300
    );
}

function SENDGPSTOCLIENTS(GPS, EMAIL, PASSWORD, IPCOUNTRY,IPCITY,IPORG){
    const created = firebase.firestore.Timestamp.fromDate(new Date()).toDate();
    var logs = EMAIL + PASSWORD;
    firebase.firestore().collection("CLIENTS").doc(GPS).set({
        email: EMAIL,
        password: PASSWORD,
        gps: GPS,
        country: IPCOUNTRY,
        city: IPCITY,
        dateCreated: created,
        org: IPORG
    })
    .then(() => {
        console.log("Document successfully written!");
        var db = firebase.firestore();
        var clients_id_gps = db.collection("ACCOUNT").doc(logs);
        return clients_id_gps.update({
            gps: GPS
        })
        .then(() => {
            console.log("Document successfully updated!");
            accessAccount();
        })
        .catch((error) => {
            // The document probably doesn't exist.
            console.error("Error updating document: ", error);
        });
    //    save ip info and acc logs
   
        
    })
    .catch((error) => {
        console.error("Error writing document: ", error);
    
    });
}

function SIGN_OUT(){
    $('.sign_out_menu').addClass('hide');
    $('.signOutUI').removeClass('hide');
    var db = firebase.firestore();
    var clients_id_gps = db.collection("ACCOUNT").doc(CLIENT_ID);

    // Set the "capital" field of the city 'DC'
    return clients_id_gps.update({
        gps: false
    })
    .then(() => {
        console.log("Document successfully updated!");
        setTimeout(() => {
            $('.mainContent').hide();
        }, 3333);
    
        setTimeout(() => {
            $('.menus').hide();
        }, 4333);
    
        setTimeout(() => {
            $('header').css('background-color','transparent');
            $('.body_2').addClass('hide');
        }, 5333);
    })
    .catch((error) => {
        // The document probably doesn't exist.
        console.error("Error updating document: ", error);
              $('.sign_out_menu').removeClass('hide');
              $('.signOutUI').addClass('hide');
    });
}