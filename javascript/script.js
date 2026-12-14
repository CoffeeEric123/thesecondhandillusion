
(function () {
  'use strict';

  // Add JavaScript class
  document.documentElement.classList.add('js');

  // 1. Navigation menu
  var menu = document.querySelector('#menu-toggle');
  var nav = document.querySelector('#navigation');

  
  menu.onclick = function () {
  nav.classList.toggle('open');
    
  }

  
  
  // 2. Accordion
  document.querySelectorAll('.accordion-toggle').forEach(function (btn) {
    btn.onclick = function () {
      var parent = btn.parentNode;
      var open = parent.classList.toggle('open');

      btn.setAttribute('aria-expanded', open);
      btn.querySelector('span').textContent = open ? '-' : '+';
    };
  });

  
  
  
  // 3. Yes or no decision form
  // finding the element ids in html 
  var form = document.getElementById('decision-form');
  var result = document.getElementById('decision-result');
  // this part makes sure form and result both are found
  if (form && result) {
    // onsubmit is the function that take care of submitting action.
    form.onsubmit = function (e) {
    //prevents after the form is submitted, the site will refresh and answer cannot be displayed
      e.preventDefault();

      
      // 3 questions receiving answers from user process
      var similar = form.querySelector('[name="similar"]:checked');
      var wear = form.querySelector('[name="wear"]:checked');
      var alternative = form.querySelector('[name="alternative"]:checked');
      //checking whether all of them are selected, if none, warning about answer 3 questions first
      if (!similar || !wear || !alternative) {
        result.innerHTML = '<i class="fa-solid fa-triangle-exclamation"></i> Please answer all three questions first.';
        result.style.backgroundColor = '#862c26';
        result.style.color = 'white';
        
      }
      else {
        result.style.backgroundColor = '';
        result.style.color = '';
      //this means if those specific questions are yeses, whatever answer u chose for 2nd question, it will display this message//
        if (similar.value === 'yes' || alternative.value === 'yes') {
          result.textContent = 'Try what you already own, borrow or repair first.';
        }

      
        else if (wear.value === 'no') {
          result.textContent = 'Wait 48 hours before deciding to buy.';
        }
        else {
          result.textContent = 'This may be something you need. Consider buying second-hand.';
        }
      };
      }
    }

  
  
  
  // 4. Action card filters
  var filters = document.querySelectorAll('.filter');
  var cards = document.querySelectorAll('.action-card');
  //for each filter button, when each is clicked something will happen
  filters.forEach(function (btn) {
    btn.onclick = function () {
     //the moment you click on a new filter button, the other buttons will remove their selected status, also means false//
      filters.forEach(function (f) {
        f.classList.remove('selected');
        f.setAttribute('aria-pressed', 'false');
      });
    
      //after, the button is selected and status is true!
      btn.classList.add('selected');
      btn.setAttribute('aria-pressed', 'true');
    
    // after the button is selected, the card will show up
    //the condition is if you selected the all button, it will show everything, it will skip the else part
    //if you select a specific filter button, it will show up the matched cards and remove the unrelated cards. both if and else will run! 
    //checking each 
    cards.forEach(function (card) {
        if (btn.value === 'all' || card.classList.contains(btn.value)) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      });
    };
  });

 
 
 
 
 
  // 5. Pledge checkboxes
 // finding the html elements
 var pledges = document.querySelectorAll('#pledges input[type="checkbox"]');
 var count = document.getElementById('pledge-count');
 var reset = document.getElementById('reset-pledges');
//start updating from number 0
 function updatePledges() {
   var selected = 0;
   //this part is calculating 
   pledges.forEach(function (p) {
     if (p.checked) selected++;
     //localstorage means the browser can save the checklist, no worries about after refreshing the data is lost//
     localStorage.setItem('second-thought-' + p.id, p.checked);
   });
   // this means how pledge-count number and words combined is displayed
   if (count) {
     count.textContent = selected + ' of ' + pledges.length + ' commitments selected.';
   }
 }

// Load saved checkboxes
 pledges.forEach(function (p) {
   p.checked = localStorage.getItem('second-thought-' + p.id) === 'true';
   p.onchange = updatePledges;
 });
//run the function!
 updatePledges();

 // Reset button, false means the checked boxed will be all unchecked! and then update the pledge checkboxes.
 if (reset) {
   reset.onclick = function () {
     pledges.forEach(function (p) {
       p.checked = false;
     });
     updatePledges();
   };
 }

 



  // 6. Scroll progress bar
  // scanning id progress, this is from css
  var bar = document.getElementById('progress');
  
  //when you scroll the page, the function activates 
  window.onscroll = function () {
    // this shows total scrollable height, calclulation is total window height - the height of the visible window
    var total = document.documentElement.scrollHeight - window.innerHeight;
    // this shows if else statement in symbol ? and : form
    //first if(?) total scrollable distance is bigger than 0, the percentage of how far the user scrolled/total height is calculated
    //else (:) it will be 0 
    var progress = total > 0 ? window.scrollY / total * 100 : 0;

    // then the bar function will sub in the progress value and activate the bar moving horizontally
    if (bar) {
      bar.style.width = progress + '%';
    }
  };

  
  
  
  
  // 7. Scroll animations
  var root = document.documentElement;
  //intersection observer is a built in func in javascript
  if ('IntersectionObserver' in window) {
  //adds motion to html, previously no motion in html, only exists in css styling. this makes the list transparent and not shown yet
  root.classList.add('motion');
  //creates observer which looking elements on page
  var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
      // if the element came in on screen while scrolling, the css visible effect will comeout!
      // but it is just an instruction for how the style shows up, still gonna wait for the last 2 lines in order to activate
        if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // this means the observer don't have to check since the section apeared already, no animation repeat
        observer.unobserve(entry.target);
      }
    });
    });
    //keeping an eye on those sections with reveal parts, if the user reaches, show the efefct which is the visible effect.
    document.querySelectorAll('.reveal').forEach(function (section) {
        observer.observe(section);
    });
    }

})();
