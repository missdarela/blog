<script setup>
import {ref} from "vue"
   const input = ref('');
</script>

<template>
  <main>
    <section class="bg-[#dfdccf] h-[100vh]">
      <nav class="px-12 py-8 flex md:flex-row justify-between items-center">
        <div class="logo">
          <p class="text-4xl font-light">BELLTRIST</p>
        </div>

        <input type="checkbox" id="nav" class="hidden" />
        <label
          for="nav"
          class="box-parent md:hidden flex flex-col cursor-pointer justify-end items-end"
        >
          <div class="box w-7 pt-[1px] mb-2 bg-gray-800"></div>
          <div class="box w-4 pt-[1px] mb-2 bg-gray-800"></div>
          <div class="box w-4 pt-[1px] mb-2 bg-gray-600"></div>
          <div class="box w-7 pt-[1px] mb-2 bg-gray-600"></div>
        </label>
        <ul
          class="nav-items hidden md:flex justify-center items-center md:gap-12 font-serif"
        >
          <li>
            <a
              href="/home"
              class="text-lg text-[#6a5921] pr-10 p-1 md:border-r-2 md:border-gray-400"
              >Home</a
            >
          </li>
          <li>
            <a
              href="/blog"
              class="text-lg pr-10 p-1 md:border-r-2 md:border-gray-400 hover:text-[#6a5921]"
              >Blog</a
            >
          </li>
          <li>
            <a href="/pages" class="text-lg hover:text-[#6a5921]">Pages</a>
          </li>
        </ul>
        <div>
        <el-button class="!bg-gray-800 !text-white !text-xl !p-4">
            <router-link to="/login">Login</router-link>
        </el-button>
        <el-button class="!bg-gray-800 !text-white !text-xl !p-4">
            <router-link to="/signup">Sign Up</router-link>
        </el-button>
    </div>
      </nav>

      <div>
        <div class="md:flex md:justify-center md:items-center">
          <p class="hidden md:block md:text-9xl ml-32 leading-10">GOS</p>
          <img
            src="../assets/images/blackandwhiteman.jpg"
            alt=""
            class="md:w-1/3 w-2/3 pt-16 md:pt-0 mx-auto"
          />
          <p class="hidden md:block md:text-9xl mr-32 leading-10">SIP</p>
          <p class="md:hidden block text-7xl text-center pt-20">
            GOS <br />
            SIP
          </p>
        </div>

        <div class="flex justify-center -mt-60 md:-mt-32 gap-32 md:gap-60">
          <img
            src="../assets/images/openbook.webp"
            alt=""
            class="w-32 md:w-72"
          />
          <img src="../assets/images/leaf.png" alt="" class="w-20 md:w-60" />
        </div>
      </div>
    </section>

    <section id="two" class="px-12 py-32 bg-[#EAE9E4] font-sans">
      <h3 class="text-center text-[#6a5921] text-2xl italic">
        Your Shopping Expo
      </h3>
      <h2 class="text-5xl md:text-6xl text-center py-5">
        NEW LITERATURE POSTS
      </h2>

      <div id="card-set-one" class="py-16 flex flex-col md:flex-row md:justify-between items-stretch md:w-full gap-10">

        <div class="card-one md:w-2/3">
          <video src="../assets/images/cardvid.mp4" class="hover:opacity-80" autoplay muted loop></video>
          <p class="text-left text-[#6a5921] text-xl italic py-5 hover:text-black cursor-pointer">
            On 19. August 2024
          </p>
          <h3 class="text-3xl font-sans border-b-[1px] pb-5 border-gray-600 hover:text-[#6a5921] cursor-pointer">
            GET READY FOR A HOLIDAY ON A CHRISTMAS WEEK
          </h3>
          <div class="md:flex justify-start gap-5 py-2">
            <p class="leading-loose tracking-widest hover:text-[#6a5921] cursor-pointer">POEM</p>
            <p class="leading-loose tracking-widest hover:text-[#6a5921] cursor-pointer">COMMENTS</p>
          </div>
        </div>

        <div class="card-two md:w-2/3 py-5 md:py-0">
          <img src="../assets/images/cardgirl.jpg" class="hover:opacity-80"/>
          <p class="text-left text-[#6a5921] text-xl italic py-5 hover:text-black cursor-pointer">
            On 20. August 2024.
          </p>
          <h3 class="text-3xl font-sans border-b-[1px] pb-5 border-gray-600 hover:text-[#6a5921] cursor-pointer">
            STREAM OF THOUGHT IN NEW AGE NARRATIVE
          </h3>
          <div class="md:flex justify-start gap-5 py-2">
            <p class="leading-loose tracking-widest hover:text-[#6a5921] cursor-pointer">POEM</p>
            <p class="leading-loose tracking-widest hover:text-[#6a5921] cursor-pointer">COMMENTS</p>
          </div>
        </div>

        <div class="card-three md:w-2/3 py-5 md:py-0">
          <img src="../assets/images/pencard.jpg" class="hover:opacity-80"/>
          <p class="text-left text-[#6a5921] text-xl italic py-5 hover:text-black cursor-pointer">
            On 22. August 2024.
          </p>
          <h3 class="text-3xl font-sans border-b-[1px] pb-5 border-gray-600 hover:text-[#6a5921] cursor-pointer">
            THE BEGINNER'S GUIDE TO FOUNDATION PEN LINKS
          </h3>
          <div class="md:flex justify-start gap-5 py-2">
            <p class="leading-loose tracking-widest md:border-r-2 hover:text-[#6a5921] cursor-pointer">POEM</p>
            <p class="leading-loose tracking-widest hover:text-[#6a5921] cursor-pointer">COMMENTS</p>
          </div>
        </div>
      </div>

      <!------------------------CARD SECTION TWO------------------->

      <div
        id="card-set-two"
        class="md:pt-16 pb-4 flex flex-col md:flex-row md:justify-between items-stretch md:w-full gap-10"
      >
        <div class="card2-one md:w-2/3">
          <img src="../assets/images/card2.jpg" class="h-[285px] hover:opacity-80"/>
          <p class="text-left text-[#6a5921] text-xl italic py-5 hover:text-black cursor-pointer">
            On 24. August 2024
          </p>
          <h3 class="text-3xl font-sans border-b-[1px] pb-5 border-gray-600 hover:text-[#6a5921] cursor-pointer">
            BOOK MEETING ROOMS AND VENUES ONLINE
          </h3>
          <div class="md:flex justify-start gap-5 py-2">
            <p class="leading-loose tracking-widest hover:text-[#6a5921] cursor-pointer">POEM
                <span class="hidden md:inline ml-5">|</span>
            </p>
            <p class="leading-loose tracking-widest hover:text-[#6a5921] cursor-pointer">COMMENTS</p>
          </div>
        </div>

        <div class="card2-two md:w-2/3 py-5 md:py-0">
          <img src="../assets/images/card-two.jpg" class="hover:opacity-80"/>
          <p class="text-left text-[#6a5921] text-xl italic py-5 hover:text-black cursor-pointer">
            On 25. August 2024.
          </p>
          <h3 class="text-3xl font-sans border-b-[1px] pb-5 border-gray-600 hover:text-[#6a5921] cursor-pointer">
            WAR NOVELS TO ADD TO YOUR READING LIST
          </h3>
          <!-- <hr class="bg-gray-500 my-5 h-[1px]" /> -->
          <div class="md:flex justify-start gap-5 py-2">
            <p class="leading-loose tracking-widest hover:text-[#6a5921] cursor-pointer">POEM
                <span class="hidden md:inline ml-5">|</span>
            </p>
            <p class="leading-loose tracking-widest hover:text-[#6a5921] cursor-pointer">COMMENTS</p>
          </div>
        </div>

        <div class="card2-three md:w-2/3 py-5 md:py-0">
          <video src="../assets/images/cardvid2.mp4" autoplay muted loop class="hover:opacity-90"></video>
          <p class="text-left text-[#6a5921] text-xl italic py-5 hover:text-black cursor-pointer">
            On 26. August 2024.
          </p>
          <h3 class="text-3xl font-sans border-b-[1px] pb-5 border-gray-600 hover:text-[#6a5921] cursor-pointer">
            EVERYTHING IS BETTER ON THE BEACH, RIGHT??
          </h3>
          <div class="md:flex justify-start gap-5 py-2">
            <p class="leading-loose tracking-widest md:border-r-2 cursor-pointer hover:text-[#6a5921]">POEM
                <span class="hidden md:inline ml-5">|</span>
            </p>
            <p class="leading-loose tracking-widest cursor-pointer hover:text-[#6a5921]">COMMENTS</p>
          </div>
        </div>
      </div>
    </section>

    <!------------------------------section three----------------------->
    <section id="section-three" class="bg-[#DFDCCF] py-32 grid md:grid-cols-5 place-items-center md:gap-0 gap-10">
        <img src="../assets/images/icon1.webp" alt="" class="hover:opacity-70 cursor-pointer">
        <img src="../assets/images/icon2.webp" alt="" class="hover:opacity-70 cursor-pointer">
        <img src="../assets/images/icon3.webp" alt="" class="hover:opacity-70 cursor-pointer">
        <img src="../assets/images/icon4.webp" alt="" class="hover:opacity-70 cursor-pointer">
        <img src="../assets/images/icon5.webp" alt="" class="hover:opacity-70 cursor-pointer">

    </section>

    <!----------------------------section four ------------------------------>
    <section class="bg-[#EAE9E4] px-12 pt-32 pb-12">
        <h2 class="text-[#6a5921] text-xl italic">By Silvio Salvador</h2>
        <hr class="bg-gray-700 w-full h-[1px]"/>
        <div
        id="card-set-two"
        class="md:pt-16 pb-4 grid md:grid-cols-4 md:w-full md:gap-8 gap-10"
      >
        <div class="card2-one">
          <img src="../assets/images/card31.jpg" class="hover:opacity-80"/>
          <p class="text-left text-[#6a5921] text-xl italic py-5 hover:text-black cursor-pointer">
            On 28. August 2024
          </p>
          <h3 class="md:text-2xl text-3xl font-sans border-b-[1px] pb-5 border-gray-600 hover:text-[#6a5921] cursor-pointer">
            EXPERTISE IN BUSINESS ADVICE AND TIPS
          </h3>
          <div class="py-2">
            <p class="leading-loose tracking-widest hover:text-[#6a5921] cursor-pointer">NOVEL</p>
          </div>
        </div>

        <div class="card2-two py-5 md:py-0">
            <video src="../assets/images/cardvid3.mp4" autoplay muted loop class="hover:opacity-90"></video>
          <p class="text-left text-[#6a5921] text-xl italic py-5 hover:text-black cursor-pointer">
            On 29. August 2024.
          </p>
          <h3 class="md:text-2xl text-3xl font-sans border-b-[1px] pb-5 border-gray-600 hover:text-[#6a5921] cursor-pointer">
            THE MOST BELOVED ROMANCE NOVELS
          </h3>
          <div class="py-2">
            <p class="leading-loose tracking-widest hover:text-[#6a5921] cursor-pointer">NOVEL
            </p>
          </div>
        </div>

        <div class="card2-three py-5 md:py-0">
          <img src="../assets/images/card32.jpg" class="hover:opacity-80"/>
          <p class="text-left text-[#6a5921] text-xl italic py-5 hover:text-black cursor-pointer">
            On 30. August 2024.
          </p>
          <h3 class="md:text-2xl text-3xl font-sans border-b-[1px] pb-5 border-gray-600 hover:text-[#6a5921] cursor-pointer">
            BEST SUMMER NOVELS FOR SOMMERLIERS
          </h3>
          <div class="py-2">
            <p class="leading-loose tracking-widest md:border-r-2 cursor-pointer hover:text-[#6a5921]">NOVEL</p>
          </div>
        </div>

        <div class="card2-three py-5 md:py-0">
            <img src="../assets/images/card33.jpg" class="hover:opacity-80"/>
          <p class="text-left text-[#6a5921] text-xl italic py-5 hover:text-black cursor-pointer">
            On 31. August 2024.
          </p>
          <h3 class="md:text-2xl text-3xl font-sans border-b-[1px] pb-5 border-gray-600 hover:text-[#6a5921] cursor-pointer">
            DOWN THE STREET OF FOGGY LONDON
        </h3>
          <div class="md:flex justify-start gap-5 py-2">
            <p class="leading-loose tracking-widest md:border-r-2 cursor-pointer hover:text-[#6a5921]">NOVEL</p>
          </div>
        </div>
      </div>

      <!-----------------------------SECTION 4 SET 2-------------------> 
      <div
        id="card-set-two"
        class="md:pt-16 pb-4 grid md:grid-cols-4 md:w-full md:gap-8 gap-10"
      >
        <div class="card2-one">
          <img src="../assets/images/card34.jpg" class="hover:opacity-80"/>
          <p class="text-left text-[#6a5921] text-xl italic py-5 hover:text-black cursor-pointer">
            On 2. September 2024
          </p>
          <h3 class="md:text-2xl text-3xl font-sans border-b-[1px] pb-5 border-gray-600 hover:text-[#6a5921] cursor-pointer">
            CHILDCARE TOPICS IN MODERN LITERATURE
          </h3>
          <div class="py-2">
            <p class="leading-loose tracking-widest hover:text-[#6a5921] cursor-pointer">NOVEL</p>
          </div>
        </div>

        <div class="card2-two py-5 md:py-0">
          <img src="../assets/images/card35.jpg" class="hover:opacity-80"/>
          <p class="text-left text-[#6a5921] text-xl italic py-5 hover:text-black cursor-pointer">
            On 3. September 2024.
          </p>
          <h3 class="md:text-2xl text-3xl font-sans border-b-[1px] pb-5 border-gray-600 hover:text-[#6a5921] cursor-pointer">
            TRACING THE LINES IN DUBAI SANDS
          </h3>
          <div class="py-2">
            <p class="leading-loose tracking-widest hover:text-[#6a5921] cursor-pointer">NOVEL
            </p>
          </div>
        </div>

        <div class="card2-three py-5 md:py-0">
          <img src="../assets/images/card36.jpg" class="hover:opacity-80"/>
          <p class="text-left text-[#6a5921] text-xl italic py-5 hover:text-black cursor-pointer">
            On 4. September 2024.
          </p>
          <h3 class="md:text-2xl text-3xl font-sans border-b-[1px] pb-5 border-gray-600 hover:text-[#6a5921] cursor-pointer">
            MODERN VIEWS OF OLD CITIES STREETS
          </h3>
          <div class="py-2">
            <p class="leading-loose tracking-widest md:border-r-2 cursor-pointer hover:text-[#6a5921]">NOVEL</p>
          </div>
        </div>

        <div class="card2-three py-5 md:py-0">
            <img src="../assets/images/card37.jpg" class="hover:opacity-80"/>
          <p class="text-left text-[#6a5921] text-xl italic py-5 hover:text-black cursor-pointer">
            On 5. September 2024.
          </p>
          <h3 class="md:text-2xl text-3xl font-sans border-b-[1px] pb-5 border-gray-600 hover:text-[#6a5921] cursor-pointer">
            MUSICIANS TURN WRITERS; OVERVIEW
        </h3>
          <div class="md:flex justify-start gap-5 py-2">
            <p class="leading-loose tracking-widest md:border-r-2 cursor-pointer hover:text-[#6a5921]">NOVEL</p>
          </div>
        </div>
      </div>
    </section>
    
    <footer class="bg-[#DFDCCF] py-16">
        <!------------- footer section one ------------------>
       <div class="px-12 py-16 md:flex justify-between gap-30">
        <p class="text-5xl w-1/2">SUBSCRIBE TO OUR NEWSLETTER</p>
        <div>
        <p>Add your e-mail to subscribe to our daily newsletter</p>
        <el-form class="">
          <el-input 
          class="mt-3"
          v-model="input"
          size="large"
          type="email"
          placeholder="Add your E-mail" />
       </el-form>
        </div>
       </div>
    </footer>

    <!------------ footer section two -------------------->
    <div class="bg-black text-white pt-20">
        <h2 class="font-sans text-4xl text-center mt-14">BELLTRIST</h2>
        <p class="text-xl text-center mt-3">The perfect place for telling & sharing <br> all the storires that truly matter</p>
        <span class="italic block text-center mt-3">Fb. In. Be. </span>

        <div class="text-center pt-28 pb-4 px-12 md:flex justify-between">
        <p class="text-xl">Written with heart</p>
        <p>&copy 2024</p>
    </div>
    </div>

    
  </main>
</template>

<style lang="scss" scoped>
#nav:checked ~ .nav-items {
  display: block;
  position: fixed;
  top: 76px;
  right: 0;
  left: 0;
  bottom: 0;
  z-index: 99;
  background-color: #ffffff;
  padding-left: 50px;
  padding-block: 70px;
}
#nav:checked ~ .nav-items li {
  padding: 10px;
}

.box {
  transition: transform 0.3s ease-in-out;
}

#nav:checked ~ .box-parent {
  & .box:nth-child(2),
  .box:nth-child(3) {
    opacity: 0;
  }

  .box:first-child {
    transform: rotate(45deg) translate(9px, 8px);
  }

  .box:last-child {
    transform: rotate(-45deg) translate(9px, -9px);
  }
}
</style>
