function VidaNave(context, imagem) {
    this.context = context;
    this.imagem = imagem;
    this.x = 0;
    this.y = 0;
    this.pontos = 0;

    this.spritesheet = new Spritesheet(context, imagem, 3, 1);
    this.spritesheet.linha = 0;
    this.spritesheet.intervalo = 0;



}

VidaNave.prototype = {
    atualizar: function(){        
        if(nave.vida > 2.00){
            this.spritesheet.linha = 0;
        }else if((nave.vida <= 2.00) && (nave.vida > 1.00)){
            this.spritesheet.linha = 1;
        }else if((nave.vida <= 1.00) && (nave.vida > 0.00)){
            this.spritesheet.linha = 2;
        } else {
            this.animacao.excluirSprite(this);
        }

        if((this.pontos == 500) ||  (this.pontos == 505)) {
            if (nave.vida < 3){
            nave.vida++;
            }
        }
    },
    desenhar: function(){
        this.spritesheet.desenhar(this.x, this.y);

        var ctx = this.context;

        ctx.save();
        ctx.fillStyle = 'yellow';
        ctx.strpokeStyle = 'black';
        ctx.font = '40px CrashFont';
        ctx.fillText(this.pontos, 100, 27);
        ctx.restore();

    }
}