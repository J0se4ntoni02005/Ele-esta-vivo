function Nginho(context, imagem, ngin){
    this.context = context;
    this.imagem = imagem;
    this.x = ngin.x;
    this.y = ngin.y;
    this.velocidade = 50;

    this.spritesheet = new Spritesheet(context, imagem, 1, 2);
    this.spritesheet.linha = 0;
    this.spritesheet.intervalo = 1;

    GRITO_NGIN.currentTime = 0.0;
    GRITO_NGIN.play();
}

Nginho.prototype = {
    atualizar: function(){
        var incremento = 
            this.velocidade * this.animacao.decorrido / 1000;
        
            this.y += incremento;
       
    },
    desenhar: function(){
            this.spritesheet.desenhar(this.x, this.y);
            this.spritesheet.proximoQuadro();
    }
}