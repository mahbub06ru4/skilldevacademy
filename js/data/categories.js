/** Mega-menu / category data. Links are resolved against the site root by the header component. */
const L = (bn, en) => ({ bn, en });
const course = (id, bn, en, extra = '') => ({
  label: L(bn, en),
  path: `pages/course.html?id=${id}${extra}`,
});

export const CATEGORIES = [
  {
    id: 'abacus',
    icon: 'abacus',
    name: L('অ্যাবাকাস', 'Abacus'),
    desc: L('মানসিক গণনা, একাগ্রতা ও গতি বাড়ানোর কাঠামোবদ্ধ কোর্স।', 'A structured course for mental arithmetic, focus and speed.'),
    levels: L('৮ লেভেল · ২৪ মাস', '8 levels · 24 months'),
    links: [course('abacus', 'অ্যাবাকাস ট্রেনিং (৮ লেভেল)', 'Abacus Training (8 levels)')],
  },
  {
    id: 'phonics',
    icon: 'abc',
    name: L('ফনিক্স', 'Phonics'),
    desc: L('ইংরেজি ধ্বনি, ব্লেন্ডিং ও পড়ার ভিত্তি।', 'English sounds, blending and reading foundations.'),
    levels: L('শুরু থেকে উন্নত', 'Beginner to advanced'),
    links: [course('phonics', 'ফনিক্স ট্রেনিং', 'Phonics Training')],
  },
  {
    id: 'language',
    icon: 'languages',
    name: L('ল্যাঙ্গুয়েজ লার্নিং', 'Language Learning'),
    desc: L('বিদেশি ভাষার বেসিক কোর্স — দৈনন্দিন কথোপকথনে ফোকাস।', 'Basic foreign-language courses focused on everyday conversation.'),
    levels: L('বেসিক লেভেল', 'Basic level'),
    links: [
      course('chinese', 'চাইনিজ (বেসিক)', 'Chinese (Basic)'),
      course('korean', 'কোরিয়ান (বেসিক)', 'Korean (Basic)'),
      course('korean-eps', 'কোরিয়ান ও EPS-TOPIK প্রস্তুতি', 'Korean & EPS-TOPIK Prep'),
      course('japanese', 'জাপানি (বেসিক)', 'Japanese (Basic)'),
    ],
  },
  {
    id: 'visa',
    icon: 'file',
    name: L('ভিসা প্রসেস', 'Visa Process'),
    desc: L('ভিসা আবেদন, ডকুমেন্ট ও অ্যাপয়েন্টমেন্ট প্রক্রিয়ার প্রশিক্ষণ।', 'Training on visa applications, documents and appointments.'),
    levels: L('অনলাইন ও অফলাইন', 'Online & offline'),
    links: [course('visa', 'ভিসা প্রসেস ট্রেনিং', 'Visa Process Training')],
  },
  {
    id: 'ticketing',
    icon: 'plane',
    name: L('এয়ার টিকেটিং', 'Air Ticketing'),
    desc: L('Amadeus, Sabre ও Galileo-তে ব্যবহারিক রিজার্ভেশন প্রশিক্ষণ।', 'Practical reservation training on Amadeus, Sabre and Galileo.'),
    levels: L('Amadeus · Sabre · Galileo', 'Amadeus · Sabre · Galileo'),
    links: [course('ticketing', 'এয়ার টিকেটিং ট্রেনিং', 'Air Ticketing Training')],
  },
  {
    id: 'programming',
    icon: 'code',
    name: L('স্কুল প্রোগ্রামিং', 'School Programming'),
    desc: L('Python, C ও Java-তে ৬ মাসের বিগিনার-ফ্রেন্ডলি কোর্স।', 'A beginner-friendly 6-month course in Python, C and Java.'),
    levels: L('৬ মাস · Python, C, Java', '6 months · Python, C, Java'),
    links: [course('school-programming', 'স্কুল প্রোগ্রামিং কোর্স', 'School Programming Course')],
  },
  {
    id: 'software',
    icon: 'laptop',
    name: L('সফটওয়্যার ডেভেলপমেন্ট', 'Software Development'),
    desc: L('ওয়েব, মোবাইল, বিজনেস সফটওয়্যার ও SaaS-এর প্রজেক্ট-ভিত্তিক ট্রেনিং।', 'Project-based training in web, mobile, business software and SaaS.'),
    levels: L('৬টি প্যাকেজ · ৳১০,০০০ থেকে', '6 packages · from ৳10,000'),
    links: [
      course('software', 'ওয়েবসাইট ডেভেলপমেন্ট', 'Website Development', '&pkg=web'),
      course('software', 'অ্যান্ড্রয়েড অ্যাপ', 'Android App', '&pkg=android'),
      course('software', 'আইওএস অ্যাপ', 'iOS App', '&pkg=ios'),
      course('software', 'লাইভ অ্যাপ্লিকেশন', 'Live Application', '&pkg=live'),
      course('software', 'বিজনেস সফটওয়্যার', 'Business Software', '&pkg=business'),
      course('software', 'SaaS প্রোডাক্ট', 'SaaS Product', '&pkg=saas'),
    ],
  },
];
