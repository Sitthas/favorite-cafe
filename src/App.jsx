import './App.css';

function App() {
  const menuItems = [
    {
      id: 1,
      name: '9th September Signature',
      price: '90 ฿',
      image: 'https://img.wongnai.com/p/400x0/2020/12/10/559e6666ce744deabbf36cffc372d156.jpg'
    },
    {
      id: 2,
      name: 'อเมริกาโน่เย็น',
      price: '55 ฿',
      image: 'https://img.wongnai.com/p/800x0/2026/02/01/c5a617d213d54c6dae3ca27db22c7f9b.jpg'
    },
    {
      id: 3,
      name: 'ชีสเค้ก',
      price: '95 – 130 ฿ ต่อชิ้น (ขึ้นอยู่กับหน้าหรือรสชาติของวันนั้น)',
      image: 'https://img.wongnai.com/p/400x0/2020/07/12/b647bef097fc4ba5ae7b814c2b63de43.jpg'
    }
  ];

  return (
    <div>
      {/* Header */}
      <header>
        <h2>9th September Eat Drink Tree</h2>
        <nav>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#menu">Menu</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      {/* Hero Section */}
      <section id="home" className="hero">
        <img 
          src="https://img.wongnai.com/p/1920x0/2018/03/07/b343d172534b4ea494eca87d81181362.jpg" 
          alt="9th September Eat Drink Tree" 
          className="hero-img"
        />
        <h1>9th September Eat Drink Tree</h1>
        <p>“คาเฟ่ในสวนบ้านไม้ ร่มรื่นใต้จามจุรียักษ์ กาแฟดี เบเกอรี่อร่อย”</p>
      </section>

      {/* About Cafe */}
      <section id="about" className="about">
        <h2>About Cafe</h2>
        <p><strong>ชื่อร้าน:</strong> 9th September Eat Drink Tree</p>
        <p><strong>ที่ตั้ง:</strong> ถนนสุดบรรทัด ตำบลปากเพรียว อำเภอเมืองสระบุรี จังหวัดสระบุรี</p>
        <p><strong>จุดเด่นของร้าน:</strong> ตัวร้านเป็นบ้านไม้ดีไซน์อบอุ่น ล้อมรอบด้วยจามจุรียักษ์ต้นใหญ่ให้ความร่มรื่น สไตล์ธรรมชาติสุดชิลล์</p>
        <p>
          คาเฟ่สุดฮิตใจกลางเมืองสระบุรี โดดเด่นด้วยบรรยากาศต้นไม้ใหญ่คลุมรอบร้าน ให้ฟีลลิ่งเหมือนได้มานั่งพักผ่อนในบ้านสวน 
          มีเมนูเครื่องดื่มคุณภาพเยี่ยม เมล็ดกาแฟหอมกลมกล่อม และเบเกอรี่อบใหม่ที่พร้อมเสิร์ฟให้ทุกคนได้มาเช็กอินและผ่อนคลาย
        </p>
      </section>

      {/* Menu Section */}
      <section id="menu" className="menu">
        <h2>เมนูแนะนำ</h2>
        <div className="menu-grid">
          {menuItems.map((item) => (
            <div key={item.id} className="menu-card">
              <img src={item.image} alt={item.name} />
              <h3>{item.name}</h3>
              <p className="price">{item.price}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact">
        <h2>Contact Us</h2>
        <div className="contact-info">
          <p>📍 <strong>ที่อยู่:</strong> 114/5 ถนนสุดบรรทัด ตำบลปากเพรียว อำเภอเมืองสระบุรี จังหวัดสระบุรี 18000</p>
          <p>⏰ <strong>เวลาเปิด–ปิด:</strong> เปิดบริการทุกวัน เวลา 07:00 – 17:00 น.</p>
          <p>📞 <strong>เบอร์โทรศัพท์:</strong> 082-199-9559</p>
          <p>📘 <strong>Facebook:</strong> 9th September Eat Drink Tree</p>
        </div>
      </section>

      {/* Footer */}
      <footer>
        <p>© 2026 My Favorite Cafe</p>
      </footer>
    </div>
  );
}

export default App;