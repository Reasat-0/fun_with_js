// লাইন ১: debounce ফাংশন তৈরি করা হচ্ছে। এটি আসল ফাংশন (func) এবং অপেক্ষার সময় (wait) নেয়, এবং একটি নতুন ফাংশন রিটার্ন করে।
export default function debounce(func: Function, wait: number = 0): Function {

  // লাইন ২: চলমান টাইমারের ID জমা রাখার জন্য ভেরিয়েবল। শুরুতে কোনো টাইমার নেই তাই null।
  // এটি closure-এর ভেতরে থাকায় প্রতিবার কল হলেও এর মান হারিয়ে যায় না।
  let timeoutID: ReturnType<typeof setTimeout> | null = null;

  // লাইন ৩: এটিই সেই "wrapper function" যা রিটার্ন হবে এবং ইউজার আসলে এটিকেই বারবার কল করবে।
  // `this: any` দিয়ে TypeScript-কে বলা হচ্ছে যে এই ফাংশনটি যেকোনো object-এর context-এ কল হতে পারে।
  // `...args: any[]` দিয়ে কল করার সময় পাঠানো সব argument একটি অ্যারেতে নেওয়া হচ্ছে।
  return function (this: any, ...args: any[]) {

    // লাইন ৪: এই মুহূর্তে wrapper ফাংশনটি যে object-এর অধীনে কল হয়েছে, সেই `this`-কে `context`-এ সংরক্ষণ করা হচ্ছে।
    // কারণ ভেতরের `setTimeout`-এর সাধারণ ফাংশনে ঢুকলে আসল `this` হারিয়ে যায়।
    const context = this;

    // লাইন ৫: আগে থেকে কোনো টাইমার চালু থাকলে তা বাতিল করা হচ্ছে, যাতে আগের কলটি আর রান না হয়।
    // `timeoutID` যদি null হয়, তবে `?? undefined` ব্যবহার করা হয়েছে কারণ TypeScript-এ `clearTimeout(null)` এরর দেয়, কিন্তু `clearTimeout(undefined)` নিরাপদে চলে।
    clearTimeout(timeoutID ?? undefined);

    // লাইন ৬: নতুন করে `wait` মিলিসেকেন্ডের একটি টাইমার সেট করা হচ্ছে এবং তার ID `timeoutID`-তে রাখা হচ্ছে।
    timeoutID = setTimeout(function () {

      // লাইন ৭: যেহেতু টাইমারের সময় শেষ এবং ফাংশন রান হতে যাচ্ছে, তাই `timeoutID` আবার `null` করে পরিষ্কার করা হচ্ছে।
      timeoutID = null;

      // লাইন ৮: অবশেষে আসল ফাংশন (`func`)-কে চালানো হচ্ছে—সংরক্ষিত `context` (`this`) এবং সর্বশেষ কলের `args` দিয়ে।
      func.apply(context, args);
    }, wait);
  };
}
