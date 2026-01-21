import logo from "@/assets/logo.png";

const Footer = () => {
  return (
    <footer className="bg-trust-navy text-white py-12">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <img src={logo} alt="Ing. Pavel Mihalo logo" className="w-12 h-12 object-contain" />
              <span className="text-xl font-bold">Ing. Pavel Mihalo</span>
            </div>
            <p className="text-trust-light opacity-90 mb-4">
              Pojišťovací makléř, se sídlem Modřínova 2436/2, 326 00 Plzeň, zapsán do registru MFČR, č. reg. 034153PM
            </p>
          </div>
          
          <div>
            <h3 className="font-semibold text-lg mb-4">Služby</h3>
            <ul className="space-y-2 text-trust-light opacity-90">
              <li>Životní pojištění</li>
              <li>Pojištění majetku</li>
              <li>Autopojištění</li>
              <li>Zdravotní pojištění</li>
              <li>Podnikatelské pojištění</li>
              <li>Cestovní pojištění</li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold text-lg mb-4">Kontakt</h3>
            <div className="space-y-2 text-trust-light opacity-90">
              <p>377 919 291 - 2</p>
              <p>maklerstvi@mihalo.cz</p>
              <p>Modřínova 2436/2<br />326 00 Plzeň</p>
              <p>IČO: 43327311, DIČ: CZ6312251704</p>
            </div>
          </div>
        </div>
        
        <div className="border-t border-trust-blue/30 mt-8 pt-8 text-center text-trust-light opacity-75">
          <p>&copy; 2024 Ing. Pavel Mihalo. Všechna práva vyhrazena.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;