'use strict'; {
    $(function(){

    //menu
        $('.menu__btn').on('click', function(){
            $('.menu').addClass('active');
        });

        $('.menu__btn').on('click', function(){
            $('.trial__btn--sp--fixed').addClass('menu--active');
        });

        $('.menu, .header__logo, .menu__btn--close,.menu--trial__btn').on('click', function(){
            $('.menu').removeClass('active');
        });


    //scroll
        const speed = 10;
        const height_header = 80;

        $('.menu--about').on('click', function(){
            const aboutPosition = $('#about').offset().top;
            
            $('html, body').animate(
                {scrollTop: aboutPosition - height_header}, speed
            );
        });

        $('.menu--features').on('click', function(){
            const featuresPosition = $('#features').offset().top;
            
            $('html, body').animate(
                {scrollTop: featuresPosition - height_header}, speed
            );
        });

        $('.menu--guarantee').on('click', function(){
            const guaranteePosition = $('#guarantee').offset().top;
            
            $('html, body').animate(
                {scrollTop: guaranteePosition - height_header}, speed
            );
        });

        $('.menu--organic').on('click', function(){
            const organicPosition = $('#organic').offset().top;
            
            $('html, body').animate(
                {scrollTop: organicPosition - height_header}, speed
            );
        });

        $('.menu--farmer').on('click', function(){
            const farmerPosition = $('#farmer').offset().top;
            
            $('html, body').animate(
                {scrollTop: farmerPosition - height_header}, speed
            );
        });

        $('.menu--feedback').on('click', function(){
            const feedbackPosition = $('#feedback').offset().top;
            
            $('html, body').animate(
                {scrollTop: feedbackPosition - height_header}, speed
            );
        });

        $('.menu--questions').on('click', function(){
            const questionsPosition = $('#questions').offset().top;
            
            $('html, body').animate(
                {scrollTop: questionsPosition - height_header}, speed
            );
        });

        $('.menu--trial__btn').on('click', function(){
            const trialPosition = $('#trial').offset().top;
            
            $('html, body').animate(
                {scrollTop: trialPosition - height_header}, speed
            );
        });
              
        $('.header__logo--main').on('click', function(){
            const topPosition = 0;
            
            $('html, body').animate(
                {scrollTop: topPosition}, 600
            );
        });
        
        $('.trial__btn--sp--fixed, .trial__btn--pc--main, .trial__btn--pc').on('click', function(){
            const trialPosition = $('#trial').offset().top;
            
            $('html, body').animate(
                {scrollTop: trialPosition - height_header}, 600
            );
        });

        $('.organic__btn').on('click', function(){
            const organicPosition = $('#organic').offset().top;
            
            $('html, body').animate(
                {scrollTop: organicPosition - height_header}, 600
            );
        });
        
    //features more
        $('.features__item__more01').on('click', function(){
            $('.features__item__more01, .features__item__detail01').addClass('active');
        });

        $('.features__item__close01').on('click', function(){
            $('.features__item__more01, .features__item__detail01').removeClass('active');
        });

        $('.features__item__more02').on('click', function(){
            $('.features__item__more02, .features__item__detail02').addClass('active');
        });

        $('.features__item__close02').on('click', function(){
            $('.features__item__more02, .features__item__detail02').removeClass('active');
        });

        $('.features__item__more03').on('click', function(){
            $('.features__item__more03, .features__item__detail03').addClass('active');
        });

        $('.features__item__close03').on('click', function(){
            $('.features__item__more03, .features__item__detail03').removeClass('active');
        });

    // organic more
        $('.organic__item__more01').on('click', function(){
            $('.organic__item__more01, .organic__item__detail01').addClass('active');
        });

        $('.organic__item__close01').on('click', function(){
            $('.organic__item__more01, .organic__item__detail01').removeClass('active');

            const organic01 = $('#organic__item01').offset().top;
            
            $('html, body').animate(
                {scrollTop: organic01 - height_header - 300}, 200
            );
        });
        
        $('.organic__item__more02').on('click', function(){
            $('.organic__item__more02, .organic__item__detail02').addClass('active');
        });

        $('.organic__item__close02').on('click', function(){
            $('.organic__item__more02, .organic__item__detail02').removeClass('active');

            const organic02 = $('#organic__item02').offset().top;

            $('html, body').animate(
                {scrollTop: organic02 - height_header - 300}, 200
            );
        });

    // questions more
        $('.questions__item__more01').on('click', function(){
            $('.questions__item__more01, .questions__item__detail01').addClass('active');
        });

        $('.questions__item__detail__close01').on('click', function(){
            $('.questions__item__more01, .questions__item__detail01').removeClass('active');
        });

        $('.questions__item__more02').on('click', function(){
            $('.questions__item__more02, .questions__item__detail02').addClass('active');
        });

        $('.questions__item__detail__close02').on('click', function(){
            $('.questions__item__more02, .questions__item__detail02').removeClass('active');
        });

    // trial__btn--sp--fixed fade out
         $(window).on('load scroll', function(){
            const trialBtnOffset = $('.trial__btn--sp--fixed').offset().top;
            const sectionTrialFooterOffset = $('.section--trial--footer').offset().top;
            
            if(trialBtnOffset > sectionTrialFooterOffset - 100){
                $('.trial__btn--sp--fixed').addClass('fadeOut');
            }
            
            if(trialBtnOffset < sectionTrialFooterOffset){
                $('.trial__btn--sp--fixed').removeClass('fadeOut');
            }
        });

    });
}