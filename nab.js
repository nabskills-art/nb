
var sideMenuView = 0;
var security = 0;
var IPCODE,IP_CITY,IP_COUNTRY,ORGANIZATION; 
var firstName, lastName, emailInp, passwordInp;


$(document).ready(function(){
    
    var firebaseConfig = {
        apiKey: "AIzaSyANDYFN86AAS4wSUbeFtWvbQU5HFbN76Jw",
        authDomain: "nabetuaful-4efe5.firebaseapp.com",
        projectId: "nabetuaful-4efe5",
        storageBucket: "nabetuaful-4efe5.firebasestorage.app",
        messagingSenderId: "89637549716",
        appId: "1:89637549716:web:01e566d1b4509103aa6681"
    };
    // Initialize Firebase
    firebase.initializeApp(firebaseConfig);
    
    
    gps();
    successChecker();  
    showPricePlan();

    $(".menus ul li").click(function(){
        showPricePlan();
    });
    $(".menu_bx_cntr ul li").click(function(){
        console.log('OPEN');
        showPricePlan();
    });
    $(".dbx2_img").click(function(){
        showPricePlan();
    });

            
});

// 2026
function showLoaderUI(){
    restartVideo();
    $('.ldrPage').css('visibility', 'visible');
}

function hideLoaderUI(){
    $('.ldrPage').css('visibility', 'hidden');

    // EXTRAS
    $('#signIn_txt').text('SIGN IN');
    $('.submitPasswordBtn .ldr').addClass('hide');

    $('#next_txt').text('NEXT');
    $('.submitEmailBtn .ldr').addClass('hide');
}

function signIn(x){
    $('.login_panel .errorBX span').text("");
    if(x == 1){
        console.log('SIGN IN');
        $('#login_txt').text('');
        $('.login_btn .ldr').removeClass('hide');

        setTimeout(
            function(){
                $('#login_txt').text('LOGIN');
                $('.ldr').addClass('hide');

                $('.login_panel').removeClass('hide');
            },3200
        );
    }
    if(x == 2){
        // GET EMAIL
        var email = $('#login_email_input').val().toLowerCase();
        var email_raw = $.trim(email);
        emailInp = email_raw;
        console.log('Email: ' + emailInp);

        if (emailInp != '') {


            // SAVE AND MOVE TO PASSWORD
            $('#next_txt').text('');
            $('.submitEmailBtn .ldr').removeClass('hide');
            setTimeout(
                function(){
                    $('#next_txt').text('NEXT');
                    $('.submitEmailBtn .ldr').addClass('hide');
                    $('.loginEmail').addClass('hide');
                    $('.loginPassword').removeClass('hide');
                },2300
            );
        }else{
         $('.login_panel .errorBX span').text("Enter a valid Email");
            setTimeout(() => {
              $('.login_panel .errorBX span').text("");
                
            }, 8888);
        }
    }
    if(x == 3){
        showLoaderUI();
        // GET PASSWORD
        var password = $('#login_password_input').val();
        var password_raw = $.trim(password);
        passwordInp = password_raw;
        console.log('Password: ' + passwordInp);

        if (passwordInp != '') {
            // SAVE AND MOVE TO PASSWORD
            $('#signIn_txt').text('');
            $('.submitPasswordBtn .ldr').removeClass('hide');

            // GET USER FROM ACCOUNT DB
            var logs = emailInp+passwordInp;
            GETUSERACCOUNT(logs);
            
            
        }
    }
}
function createAccountGD(x){
    
    // gps();
    if (x==1) {
         firstName = $('#first_name_inp').val().toLowerCase();    
         lastName = $('#last_name_inp').val().toLowerCase();  

        if (firstName != '' && lastName != '') {
            // console.log('First Name: '+firstName);
            $('.slc').hide();
            $('.createAccNextBtn .ldr').removeClass('hide');
            setTimeout(() => {
                $('.slc').show();
                $('.createAccNextBtn .ldr').addClass('hide');
                // HIDE STEP1 N SHOW STEP2
                $('.step1').addClass('hide');
                $('.step2').removeClass('hide');
            }, 2350);
        } else{
            $('.errorBX span').text('Input fields cannot be left blank');
            setTimeout(() => {
            $('.errorBX span').text('');
                
            }, 4444);
        }
    }
    if (x==2) {
         emailInp = $('#email_inp').val().toLowerCase();    
         passwordInp = $('#password_inp').val();  
        var confirmInp = $('#confirm_password_inp').val();  
      

        if (emailInp != '' && passwordInp != '' && confirmInp != '') {
            console.log('Email: '+emailInp);
            console.log('Pass: '+passwordInp);
            $('.stp3_btn a').css('width', 'fit-content');
            $('.slc').hide();
            $('.stp3_btn .ldr').removeClass('hide');
            setTimeout(() => {
                $('.stp3FormGrp').addClass('hide');
                $('.stp3_btn a').css('width', '100%');
                $('.slc').show();
                $('.stp3_btn .ldr').addClass('hide');
                // ACCOUNT CREATED NOW PAY ME
                CREATEACCOUNT(firstName,lastName,emailInp,passwordInp);

            }, 4350);
        }else{
            $('.step2 errorBX span').text('Inputs fields cannot be left blank');
            setTimeout(() => {
                $('.step2 errorBX span').text('');
                }, 4444);
        }
    }
}

function open_login(){
    $('.login_panel').removeClass('hide');
}

function createAccount(x){
    // $('#createAcc_txt').text('');
    $('.slc').hide();
    $('.createAccountBtn .ldr').removeClass('hide');

    setTimeout(() => {
        $('.slc').show();
        $('.createAccountPage').removeClass('hide');

        $('.menu_bx_cntr').hide();
        $('.createAccountBtn .ldr').addClass('hide');

    }, 3200);
}

// 
function home(){
    location.reload();
}

// SUCCESS CHECKER
function successChecker(){
    $(".check-icon").hide();
    setTimeout(function () {
      $(".check-icon").show();
    }, 10);
}

// ACCOUNT
function closePlans(){
    $('.planCard').hide();
    setTimeout(() => {
        $('.PLANS').addClass('hide');
        $('header').css('background-color','white');
    }, 1100);
}

function openDashboardMenu(){
    // $('.sde').addClass('sdeAnimation');
    // $(".sde").animate({width:'toggle'},350);
    if (sideMenuView == 0) {
        $(".sde").animate({width:'198px'},350);
        $('.sideMenuControl i').text('visibility_off');
        sideMenuView = 1;
    }else if (sideMenuView == 1) {
        $(".sde").animate({width:'0%'},350);
        $('.sideMenuControl i').text('visibility');
        sideMenuView = 0;
    }else{
        sideMenuView = 0;
    }
}

function signOut(){
    SIGN_OUT();    
}

function showPricePlan(){
    $('.login_panel').addClass('hide');

    if (security == 1) {
        $('.login_panel').removeClass('hide');
        security = 0;
    }else{
        setTimeout(() => {
            $('.PLANS').show();
            $('.PLANS').removeClass('hide');
            $('header').css('background-color','transparent');
            security = 1;
            
        }, 1800);
        
            setTimeout(() => {
                    $('.planCard').removeClass('hide');
                    $('.planCard').show();
                    
            }, 3600);
    }

   
}

function move_to_password(){
    $('.loginPassword').removeClass('hide');
    $('.loginEmail ').addClass('hide');
}
function move_to_email(){
    $('.login_panel .errorBX span').text("");
    $('.loginPassword').addClass('hide');
    $('.loginEmail ').removeClass('hide');
}