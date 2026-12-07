npm i express mongoose
npm i dotenv
npm i jsonwebtoken
npm i cookie-parser
npm i bcryptjs
npm i multer
npm install @imagekit/nodejs


* jab aap application create kroga 1st kam hai feautre deside krna

==> Authentication
  ==> register (1. user ka data save krna  2. token user ko dena)
  ==> login
  ==> logout (token blacklisting)
  ==> [otp based registration]

==> post
  ==> create
  ==> can see the feed (feed mein multiple post ho sakti hai jiska follow kiya honga)
  ==> like posts (collection type topic hai)
  ==> save post

==> user
  ==> follow
  ==> following




user = {
   username: String,
   email: String,
   password: String,
   bio: String,
   profile_image: String
}



cloud stroge provider use krnaga -> imagekit.io use kr rahi honga
(i) default user image  -> search
(ii) imagekit.io mein image upload krna hai



server                Database

ek user register krna bakto req kr ta hai server pai 2 cheej data email username
pehela server check krega exist krta hai ki nahin

server hain mongodb Database mein query krega on the basis of email ish query ka result baaps sai mill jayega server ko

// why we don't send password in responce when we register a user in bullet points (serch chaptgpt)
// on the scale of 1 to 10 how strongly you recommend me to not send password in any form in the response

* kabhi bhi user ka password responce mein nahi bhejta hain

s3 imagekit cloudinary 3 cloud stroge provider hai 3no ka pass power hai hamra koi si bhi fle ko apna pass rakhenaga koi bhi user un file ko manngaiga unhi file ko ye serve kr denga

ye jo hamra user hai ye jo file upload krega server pai ish file ko kaise send karenaga imagekit taak jo imagekit hota hai server sai file manngataa hai ush file ka return mein url dedata hai ush url ka use karta hua hamara file ko access kr paata hain ushi ka liye multer ka use krta hain

jo hamara file handling hona bala hai multer ka use karenaga aur express kiyuu file ko handle nahi kar paata dekhenga

topics
express validater
node mailer


ek post kaisa dikhaga uska under data kon kon sa rahiga
{
    caption: String,
    img_url: String,
    user: user_id // ish paricular post ko kish user na create kiya hai uska id denga,
    createdAt: Date-time,
}