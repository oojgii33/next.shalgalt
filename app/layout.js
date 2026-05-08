import "./globals.css";

export default function RootLayout({ children }) {
  return (
    <html lang="mn">
      <body className="min-h-full flex flex-col">
        <main className="flex-1 bg-gray-50">{children}</main>
      </body>
    </html>
  );
}
//1-r heseg 1.a 2.a 3.d 4.d 5.d 6.a 7.a 8.b 9.b 10.b 11.c 12.d 13.c
//2-r heseg 1.csr ni hereglegchiin tohooromjin deer render hiij haruulna ,ssr ni server deer render hiiged hereglegchruu ywuulna
// 2.2 Image dawuutal --> Зургуудыг автоматаар оновчлох,Динамик зургуудыг хурдан ачаалах,CDN ашиглахад тохиромжтой
// 2.3 dinamic router
// 2.4localStorage deer data hadgalna-->localStorage.setItem('key', value) ingej hadgalna
// 2.5 propsoor damjuulad oorchilno
