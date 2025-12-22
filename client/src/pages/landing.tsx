import React from "react";
import { motion } from "framer-motion";
import { 
  CheckCircle2, 
  AlertCircle, 
  Clock, 
  Leaf, 
  Droplets, 
  ShieldCheck, 
  ArrowRight,
  Star,
  XCircle
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

import heroImage from "@assets/webp_images/fresh_green_smoothie_with_ingredients.webp";
import clockImage from "@assets/webp_images/abstract_clock_made_of_fruits_and_leaves.webp";
import bookCover from "@assets/webp_images/digital_ebook_cover_for_gut_health_guide.webp";
import mariaProfile from "@assets/webp_images/4b6aa70b-c0f8-44f3-84f1-49cec73a1fef_1766188578227.webp";
import fernandaProfile from "@assets/webp_images/c57e083e-3641-4d5e-872f-12e7a7a7fc6d_1766188713316.webp";
import ricardoProfile from "@assets/webp_images/Image_202512192149_1766192624280.webp";
import ricardoSignature from "@assets/webp_images/ricardo_mendes_handwritten_signature.webp";

// Animation variants
const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function LandingPage() {
  const scrollToOffer = () => {
    const element = document.getElementById("offer");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans overflow-x-hidden selection:bg-green-100 selection:text-green-900">
      {/* Announcement Bar */}
      <div className="bg-primary text-primary-foreground py-2 text-center text-sm font-semibold tracking-wide">
        🛑 PARE DE SOFRER COM INCHAÇO E CONSTIPAÇÃO HOJE
      </div>

      {/* HEADER / HERO SECTION */}
      <header className="relative pt-12 pb-20 lg:pt-24 lg:pb-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-green-50 to-background -z-10" />
        
        <div className="container mx-auto px-4">
          <motion.div 
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center"
          >
            <motion.h1 
              variants={fadeIn}
              className="text-3xl md:text-5xl lg:text-6xl font-black text-foreground mb-6 leading-tight"
            >
              O Fim da Barriga Inchada: Como <span className="text-primary underline decoration-secondary decoration-4 underline-offset-4">"Obrigar"</span> Seu Intestino a Funcionar Como um Reloginho Todos os Dias 
              <span className="block text-2xl md:text-3xl font-medium text-muted-foreground mt-4 font-sans">(Sem Laxantes e Sem Dores)</span>
            </motion.h1>

            <motion.p 
              variants={fadeIn}
              className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto"
            >
              Descubra o <strong>Protocolo</strong> que destrava seu intestino com cardápios de batidas vitaminadas deliciosas e em 3 dias veja seu corpo funcionar perfeitamente.
            </motion.p>

            <motion.div variants={fadeIn} className="flex justify-center">
              <Button 
                onClick={scrollToOffer}
                size="lg" 
                className="bg-green-600 hover:bg-green-700 text-white text-sm md:text-lg px-6 md:px-8 py-4 md:py-6 h-auto rounded-full shadow-xl hover:shadow-2xl transition-all transform hover:-translate-y-1 font-bold animate-pulse flex items-center justify-center gap-2"
              >
                <span>QUERO DESTRAVAR MEU INTESTINO AGORA</span>
                <ArrowRight className="h-4 md:h-5 w-4 md:w-5" />
              </Button>
            </motion.div>
          </motion.div>

          {/* Hero Image / Visual */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="mt-12 md:mt-16 max-w-5xl mx-auto grid md:grid-cols-2 gap-8 items-center"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-500 bg-gray-100 min-h-[400px]">
              <img 
                src={heroImage} 
                alt="Suco verde detox" 
                className="w-full h-auto object-cover"
                loading="eager"
                width="600"
                height="400"
                decoding="async"
                fetchpriority="high"
              />
              <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-lg text-sm font-semibold text-green-800 shadow-lg">
                ✅ 100% Natural
              </div>
            </div>
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-2xl shadow-lg border-l-4 border-secondary">
                <div className="flex items-start gap-4">
                  <div className="bg-green-100 p-3 rounded-full">
                    <Clock className="w-6 h-6 text-green-700" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-1">Resultados em 3 Dias</h3>
                    <p className="text-muted-foreground text-sm">Sinta o alívio e a leveza logo nas primeiras 72 horas do protocolo.</p>
                  </div>
                </div>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-lg border-l-4 border-secondary">
                <div className="flex items-start gap-4">
                  <div className="bg-green-100 p-3 rounded-full">
                    <Leaf className="w-6 h-6 text-green-700" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-1">Sem Remédios Químicos</h3>
                    <p className="text-muted-foreground text-sm">Chega de cólicas e dependência. Use o poder dos alimentos certos.</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </header>

      {/* BLOCO 1: IDENTIFICAÇÃO E EMPATIA (A DOR) */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-8">
              Você sente que sua barriga tem <span className="text-red-500">"vida própria"</span>?
            </h2>
            
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              Não importa o quanto você beba água ou coma salada, parece que nada funciona. 
              Você acorda com a barriga reta, mas ao longo do dia ela vai estufando, estufando... 
              até parecer que você está grávida de 6 meses no final da tarde.
            </p>

            <p className="text-lg text-muted-foreground mb-12 leading-relaxed">
              E o pior não é só a estética. É a sensação terrível de peso, os gases que causam 
              constrangimento, o humor que muda do nada e aquela pele sem vida.
            </p>

            <div className="bg-red-50 p-8 rounded-2xl border border-red-100 mb-12">
              <h3 className="text-xl font-bold text-red-800 mb-6 flex items-center gap-2">
                <AlertCircle className="w-6 h-6" />
                Você já tentou:
              </h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <XCircle className="w-6 h-6 text-red-500 shrink-0" />
                  <span className="text-red-900 font-medium">Laxantes de farmácia (que causam cólicas horríveis).</span>
                </li>
                <li className="flex items-start gap-3">
                  <XCircle className="w-6 h-6 text-red-500 shrink-0" />
                  <span className="text-red-900 font-medium">Chás "milagrosos" que não funcionam.</span>
                </li>
                <li className="flex items-start gap-3">
                  <XCircle className="w-6 h-6 text-red-500 shrink-0" />
                  <span className="text-red-900 font-medium">Comer ameixa e mamão até não aguentar mais.</span>
                </li>
              </ul>
            </div>

            <div className="text-center bg-green-900 text-white p-8 rounded-2xl shadow-xl">
              <h3 className="text-2xl font-bold mb-4 text-secondary">A verdade é dura:</h3>
              <p className="text-xl">
                Seu intestino não é preguiçoso. Ele está <span className="text-secondary font-black">"sujo"</span> e <span className="text-secondary font-black">"viciado"</span>.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* BLOCO 2: O MECANISMO ÚNICO (A REVELAÇÃO) */}
      <section className="py-12 bg-green-50 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-green-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/30 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000" />

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">Por que laxantes NÃO funcionam?</h2>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Laxantes não limpam seu intestino; eles apenas irritam a parede do órgão para forçar uma expulsão. 
                Com o tempo, eles matam a movimentação intestinal. O resultado? Seu intestino esquece como trabalhar sozinho.
              </p>
              
              <div className="bg-white p-6 rounded-xl shadow-sm border border-green-100 mb-6">
                <h3 className="font-bold text-green-800 text-lg mb-2">Mas fique tranquila...</h3>
                <p className="text-gray-700">
                  O fim dos gases e da barriga estufada É POSSIVEL e melhor ainda sem precisar de remédios.
                </p>
              </div>

              <p className="font-medium text-lg mb-4">
                A solução não está em laxantes, mas em uma <span className="text-primary font-bold">Limpeza Intestinal Caseira</span> baseada na combinação exata de Vitaminas e Fibras Ativadoras.
              </p>
            </div>
            
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-green-400 to-green-600 rounded-full opacity-20 blur-2xl" />
              <img 
                src={clockImage} 
                alt="Intestino reloginho" 
                className="relative w-full max-w-md mx-auto drop-shadow-2xl hover:scale-105 transition-transform duration-500"
                loading="lazy"
                width="400"
                height="400"
                decoding="async"
              />
            </div>
          </div>
        </div>
      </section>

      {/* BLOCO 3: O QUE VOCÊ VAI RECEBER (ENTREGÁVEIS) */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-secondary font-bold tracking-wider uppercase text-sm">Apresentamos o Método</span>
            <h2 className="text-3xl md:text-5xl font-bold mt-2 mb-6 text-green-900">
              O GUIA DA LIMPEZA INTESTINAL CASEIRA
            </h2>
            <p className="text-xl text-muted-foreground">
              O Protocolo Definitivo para Desinflamar e Regular seu Corpo.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">
            <div className="order-2 md:order-1 space-y-8">
              <div className="bg-green-50 p-6 rounded-xl border border-green-100 hover:shadow-md transition-shadow">
                <h3 className="font-bold text-xl text-green-800 mb-3 flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-600" />
                  O Cardápio da Faxina de 3 Dias
                </h3>
                <p className="text-gray-600">
                  O que comer exatamente no café, almoço e jantar para soltar o intestino preso rapidamente.
                </p>
              </div>

              <div className="bg-green-50 p-6 rounded-xl border border-green-100 hover:shadow-md transition-shadow">
                <h3 className="font-bold text-xl text-green-800 mb-3 flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-600" />
                  O Segredo das Vitaminas "Vassourinhas"
                </h3>
                <p className="text-gray-600">
                  Quais suplementos naturais (baratos e fáceis de achar) aceleram a limpeza do seu organismo.
                </p>
              </div>

              <div className="bg-green-50 p-6 rounded-xl border border-green-100 hover:shadow-md transition-shadow">
                <h3 className="font-bold text-xl text-green-800 mb-3 flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-600" />
                  A Bebida Matinal Destravadora
                </h3>
                <p className="text-gray-600">
                  A receita do "shot" que você deve tomar em jejum para ativar o peristaltismo (movimento do intestino) em minutos.
                </p>
              </div>

              <div className="bg-green-50 p-6 rounded-xl border border-green-100 hover:shadow-md transition-shadow">
                <h3 className="font-bold text-xl text-green-800 mb-3 flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-600" />
                  Identificador de Caso
                </h3>
                <p className="text-gray-600">
                  Saiba qual é o tipo de alimento correto para o seu corpo. São 45 receitas de drinks vitaminados divididos por classe.
                </p>
              </div>
            </div>

            <div className="order-1 md:order-2 flex justify-center">
               {/* Product Mockup */}
               <div className="relative group perspective-1000">
                  <div className="absolute -inset-4 bg-gradient-to-r from-green-500 to-secondary opacity-30 blur-2xl rounded-full group-hover:opacity-50 transition-opacity duration-500" />
                  <img 
                    src={bookCover} 
                    alt="Capa do Guia" 
                    className="relative w-64 md:w-80 shadow-2xl rounded-lg transform group-hover:scale-105 transition-transform duration-500 rotate-y-12 group-hover:rotate-y-0"
                    loading="lazy"
                    width="320"
                    height="450"
                    decoding="async"
                  />
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* BLOCO 4: PROVA SOCIAL (MODELAGEM) */}
      <section className="py-12 bg-green-900 text-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-16 text-secondary">
            Veja o que diz quem já fez a Limpeza
          </h2>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card className="bg-white/10 border-none text-white backdrop-blur-sm">
              <CardContent className="pt-6">
                <div className="flex gap-1 mb-4">
                  {[1,2,3,4,5].map((i) => <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />)}
                </div>
                <p className="italic text-lg mb-6 leading-relaxed opacity-90">
                  "Eu ficava até 10 dias sem ir ao banheiro. Minha barriga era dura como pedra. Segui o Guia e no segundo dia foi um alívio que eu não sentia há anos. Perdi 2kg só de inchaço na primeira semana!"
                </p>
                <div className="flex items-center gap-3">
                  <img src={mariaProfile} alt="Maria Candida" className="w-10 h-10 rounded-full object-cover" loading="lazy" width="40" height="40" decoding="async" />
                  <div>
                    <p className="font-bold">Maria Candida</p>
                    <p className="text-sm opacity-70">42 anos</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/10 border-none text-white backdrop-blur-sm">
              <CardContent className="pt-6">
                <div className="flex gap-1 mb-4">
                  {[1,2,3,4,5].map((i) => <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />)}
                </div>
                <p className="italic text-lg mb-6 leading-relaxed opacity-90">
                  "Achava que era balela, mas as receitas são muito simples. Não precisei comprar remédios caros. Meu intestino agora é um reloginho, todo dia depois do café da manhã."
                </p>
                <div className="flex items-center gap-3">
                  <img src={fernandaProfile} alt="Fernanda Souza" className="w-10 h-10 rounded-full object-cover" loading="lazy" width="40" height="40" decoding="async" />
                  <div>
                    <p className="font-bold">Fernanda Souza</p>
                    <p className="text-sm opacity-70">35 anos</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* BLOCO 4.5: APRESENTAÇÃO DO AUTOR */}
      <section className="py-12 bg-white border-t border-gray-100">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">SOBRE O AUTOR</h2>
          <div className="max-w-5xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              {/* Foto do Autor */}
              <div className="flex justify-center md:justify-start">
                <div className="relative">
                  <div className="absolute -inset-4 bg-gradient-to-br from-green-500/20 to-green-600/20 rounded-2xl blur-xl" />
                  <img 
                    src={ricardoProfile} 
                    alt="Ricardo Mendes" 
                    className="relative w-64 h-80 rounded-2xl shadow-xl object-cover"
                    loading="lazy"
                    width="256"
                    height="320"
                    decoding="async"
                  />
                </div>
              </div>

              {/* Informações do Autor */}
              <div className="flex flex-col justify-center text-center md:text-left">
                <h3 className="text-4xl font-bold text-gray-900 mb-2">Ricardo Mendes</h3>
                <p className="text-lg text-green-600 font-semibold mb-6">Especialista em saúde digestiva</p>
                
                <p className="text-gray-700 leading-relaxed text-base mb-4">
                  Com mais de 18 anos de dedicação ao estudo da saúde digestiva, Ricardo Mendes viu de perto o sofrimento que a negligência com o intestino pode causar.
                </p>

                <p className="text-gray-700 leading-relaxed text-base mb-4">
                  Embora tenha atuado anos na área da saúde ajudando centenas de pessoas, ele percebeu uma falha grave na abordagem tradicional: o foco excessivo em remédios que apenas mascaram os sintomas.
                </p>

                <p className="text-gray-700 leading-relaxed text-base mb-4">
                  Cansado de ver pessoas dependentes de laxantes químicos que destroem a flora intestinal, Ricardo dedicou a última década a pesquisar o que os livros tradicionais ignoram: como restaurar o intestino através da bioquímica dos alimentos.
                </p>

                <p className="text-gray-700 leading-relaxed text-base mb-6">
                  Ele desenvolveu o protocolo de Limpeza Intestinal Caseira após analisar estudos que mostram que a maioria das complicações intestinais poderiam ser evitadas com a nutrição correta. Hoje, sua missão é ensinar você a recuperar seu "segundo cérebro" de forma 100% natural, sem precisar de farmácia.
                </p>

                <img 
                  src={ricardoSignature} 
                  alt="Assinatura Dr. Ricardo Mendes" 
                  className="h-40 mt-2 object-contain"
                  loading="lazy"
                  width="300"
                  height="160"
                  decoding="async"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BLOCO 5: ANCORAGEM DE PREÇO E OFERTA */}
      <section id="offer" className="py-12 bg-gradient-to-b from-white to-green-50">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100">
            <div className="bg-red-50 p-4 border-b border-red-100">
              <p className="text-red-600 font-bold flex items-center justify-center gap-2">
                <AlertCircle className="w-5 h-5" />
                A AUTO MEDICAÇÃO PODE SER PERIGOSA
              </p>
            </div>
            
            <div className="p-8 md:p-12">
              <h2 className="text-3xl font-bold mb-4 text-gray-900">
                Quanto custa sua saúde e sua autoestima?
              </h2>
              
              <p className="text-muted-foreground mb-8">
                Laxantes destroem e viciam o intestino, porém comer muita fibra e beber água do jeito errado pode piorar o inchaço.
                <br /><br />
                Existe uma forma correta de preparo e horários específicos.
              </p>

              <div className="bg-green-50 rounded-2xl p-8 mb-8 inline-block w-full max-w-md border-2 border-green-500/20">
                <p className="text-sm uppercase tracking-widest text-green-600 font-semibold mb-2">Oferta Especial Hoje</p>
                <div className="flex items-center justify-center gap-2 mb-2">
                  <span className="text-gray-400 line-through text-xl">R$ 97,00</span>
                </div>
                <div className="text-6xl font-black text-green-600 mb-2">
                  <span className="text-2xl align-top font-bold mr-1">R$</span>
                  29,90
                </div>
                <p className="text-green-700 font-medium">Pagamento único. Acesso vitalício.</p>
              </div>

              <div className="flex flex-col items-center space-y-4 w-full">
                <Button 
                  size="lg"
                  onClick={() => window.location.href = 'https://pay.cakto.com.br/3cq3vwx_694553'}
                  className="bg-green-600 hover:bg-green-700 text-white text-sm md:text-xl px-4 md:px-12 py-3 md:py-8 h-auto rounded-xl shadow-xl hover:shadow-2xl transition-all transform hover:-translate-y-1 font-bold animate-pulse w-full md:w-auto flex flex-col items-center justify-center text-center"
                >
                  COMPRAR
                </Button>
                
                <div className="flex items-center justify-center gap-4 text-sm text-gray-500 mt-4">
                  <span className="flex items-center gap-1"><ShieldCheck className="w-4 h-4" /> Compra Segura</span>
                  <span className="flex items-center gap-1"><CheckCircle2 className="w-4 h-4" /> Entrega Digital</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BLOCO 6: GARANTIA */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto flex flex-col md:flex-row items-center gap-8 bg-gray-50 p-8 rounded-2xl border border-gray-200">
            <div className="shrink-0">
              <ShieldCheck className="w-24 h-24 text-green-600" />
            </div>
            <div>
              <h3 className="text-2xl font-bold mb-4">🛡 GARANTIA BLINDADA DE 7 DIAS</h3>
              <p className="text-muted-foreground leading-relaxed">
                Você não tem risco nenhum. Baixe o Guia, aplique as técnicas e prepare as receitas. 
                Se em 7 dias você não sentir seu intestino funcionando melhor, sua barriga desinchando e sua energia voltando, 
                nós devolvemos 100% do seu dinheiro. Sem perguntas.
              </p>
            </div>
          </div>

          <div className="text-center mt-16 max-w-2xl mx-auto">
            <p className="text-lg font-medium mb-8">Você tem duas escolhas agora:</p>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="p-4 rounded-lg bg-red-50 border border-red-100 text-red-800 text-sm">
                1. Continuar sofrendo com o inchaço, os gases e a dependência de remédios.
              </div>
              <div className="p-4 rounded-lg bg-green-50 border border-green-100 text-green-800 font-bold text-sm">
                2. Clicar no botão e fazer a "Faxina" que seu corpo está implorando.
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="py-8 bg-gray-100 text-center text-gray-500 text-sm">
        <div className="container mx-auto px-4">
          <p>© {new Date().getFullYear()} Guia da Limpeza Intestinal. Todos os direitos reservados.</p>
          <p className="mt-2 text-xs">Este site não faz parte do site do Facebook ou do Facebook Inc. Além disso, este site não é endossado pelo Facebook de forma alguma.</p>
        </div>
      </footer>
    </div>
  );
}
