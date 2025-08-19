<!-- Input'lar, userInput state'ini karşılık gelen değerleriyle güncelleyecek bir onChange olay işleyicisine ihtiyaç duyar. userInput özellik adlarının karşılık gelen input isimleriyle eşleşmesinden faydalanırsanız, bu olay işleyicisini sadece tek bir kod satırıyla yazabilirsiniz

Kullanıcının input kutularına [1] [8] [8] [6] girdiğini düşünün ([] parantezleri kutulardır).

Bu durumda, userInput state şöyle olmalıdır: {charOne: "1", charTwo: "8", charThree: "8", charFour: "6"}.

Ve charOne + charTwo + charThree + charFour = "1886".

passCode = "1776" olduğundan, dört karakterin kombinasyonu passcode'a eşit olmaz ve "verified" değeri false olarak ayarlanmalıdır.


Challenge

Doğrulama kodu formu henüz kullanıcının girdisini kontrol etmiyor. Sizin göreviniz aşağıdaki gibi kurulumu tamamlamaktır:

1. Kullanıcı parola input'larından birine bir karakter yazdığında, userInput state nesnesinin ilgili özelliği, diğer özellikler
    korunarak güncellenmelidir. Özellik adlarının ve girdilerin adlarının birbiriyle eşleştiğine dikkat edin (charOne, charTwo, vb.)

2. Kullanıcı gönder butonuna tıkladığında, bir gönderme işleme fonksiyonu sayfanın yenilenmesini engellemeli ve userInput'ta
    saklanan dört karakterin kombinasyonunun passCode değerine eşit olup olmadığını kontrol etmelidir (yukarıdaki 7. satırda bildirilmiştir).

3. Eşleşiyorlarsa, verified state değeri true olarak ayarlanmalıdır. Aksi takdirde false olarak ayarlanmalıdır.

4. Kodunuz mümkün olduğunca DRY olmalıdır
-->
