import Image from 'next/image'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <Image
            src="/bgs/logo assessoria ml.svg"
            alt="Mundo Leilão"
            width={160}
            height={40}
            className="footer-logo"
          />
          <p className="footer-tagline">
            <strong>Quem aprendeu o jogo do leilão</strong> já&nbsp;está&nbsp;lucrando.
          </p>
          <div className="footer-links">
            <a href="#">Política de Privacidade</a>
            <span>|</span>
            <a href="#">Termos de Uso</a>
            <span>|</span>
            <a href="#">Política de Cookies</a>
          </div>
        </div>
        <p className="footer-disclaimer">
          Este site não é afiliado ao Facebook ou a qualquer entidade do Facebook. Após sair do Facebook, a responsabilidade não é deles e sim do nosso site. Fazemos todos os esforços para indicar claramente e mostrar todas as provas do produto e usamos resultados reais. Não vendemos o seu e-mail ou qualquer informação para terceiros. A Política de Privacidade pode ser encontrada acima neste link. RESULTADOS INDIVIDUAIS PODEM VARIAR. Os depoimentos aqui não são utilizados como uma garantia de que você obterá os mesmos resultados. Os depoimentos são exemplos reais de clientes. As estratégias compartilhadas são práticas reais que geram resultados. Os retornos mostrados não são garantia de rendimentos futuros. Investimentos em leilões envolvem riscos e você deve considerar esses fatores antes de investir.
        </p>
        <p className="footer-copy">2026 Mundo Leilão © | Todos os direitos reservados.</p>
      </div>
    </footer>
  )
}
