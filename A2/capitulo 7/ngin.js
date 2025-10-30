function Ngin(context, imagem) {
    this.context = context;
    this.imagem = imagem;
    this.x = 0;
    this.y = 0;
    this.velocidade = 0;
    this.velocidadeY = 0;
    this.velocidadeA = 0;
    this.velocidadeB = 0;
    this.velocidadeC = 0;
    this.velocidadeD = 0;
    this.vida = 0;

    // 🔹 Sistema de ataques
    this.estado = 'normal';
    this.invencivel = false;
    this.tempoAtaque = 0;
    this.duracaoAtaque = 3000;
}

Ngin.prototype = {
    atualizar: function() {
        var ctx = this.context;

        // Controle de tempo de ataque
        this.tempoAtaque += this.animacao.decorrido;
        if (this.tempoAtaque > this.duracaoAtaque) {
            this.estado = 'normal';
            this.invencivel = false;
            this.velocidadeY = 0;
            this.escolherAtaque();
        }

        // Movimento horizontal padrão
        if (this.x < 0 || this.x > ctx.canvas.width - this.imagem.width) {
            this.velocidade *= -1; 
            this.velocidadeA *= -1;  
            this.velocidadeB *= -1;
            this.velocidadeC *= -1; 
            this.velocidadeD *= -1;
        };

        // Escalonamento de velocidade com base na vida
        if ((this.vida <= 100) && (this.vida >= 81)) {
            this.velocidade = this.velocidade;
        } else if ((this.vida <= 80) && (this.vida >= 61)) {
            this.velocidade = this.velocidadeA;
        } else if ((this.vida <= 60) && (this.vida >= 41)) {
            this.velocidade = this.velocidadeB;
        } else if ((this.vida <= 40) && (this.vida >= 21)) {
            this.velocidade = this.velocidadeC;
        } else {
            this.velocidade = this.velocidadeD;
        }

        // Movimento
        if (nave.vida >= 0) {
            this.x += this.velocidade;

            // Se for o ataque de quicar, também se move verticalmente
            if (this.estado === 'ataque2') {
                this.y += this.velocidadeY;

                if (this.y < 0 || this.y > ctx.canvas.height - this.imagem.height) {
                    this.velocidadeY *= -1;
                }
            }
        }
    },

    desenhar: function() {
        this.context.drawImage(this.imagem, this.x, this.y,
            this.imagem.width, this.imagem.height);

        // Depuração de colisão (opcional)
        var ctx = this.context;
        ctx.save();
        ctx.strokeStyle = 'yellow';
        var rets = this.retangulosColisao();
        for (var i in rets) {
            var r = rets[i];
            //ctx.strokeRect(r.x, r.y, r.largura, r.altura);
        }
        ctx.restore();
    },

    retangulosColisao: function() {
        return [{
            x: this.x,
            y: this.y,
            largura: this.imagem.width,
            altura: this.imagem.height
        }];
    },

    // 🔥 Escolher ataque aleatório
    escolherAtaque: function() {
        var ataque = Math.floor(Math.random() * 3) + 1;
        this.estado = 'ataque' + ataque;
        this.tempoAtaque = 0;

        switch (ataque) {
            case 1:
                this.duracaoAtaque = 5000; // 5s
                this.chamarOvnis();
                break;
            case 2:
                this.duracaoAtaque = 4000; // 4s
                this.quicar();
                break;
            case 3:
                this.duracaoAtaque = 6000; // 6s
                this.atirarLaser();
                break;
        }
    },

    // 👾 Ataque 1 — Invoca Ovnis
    chamarOvnis: function() {
        var ngin = this;
        if (this.invocarInterval) clearInterval(this.invocarInterval);

        this.invocarInterval = setInterval(function() {
            if (ngin.estado !== 'ataque1') return;
            novoOvni();
        }, 800);

        setTimeout(function() {
            clearInterval(ngin.invocarInterval);
        }, this.duracaoAtaque);
    },

    // 💥 Ataque 2 — Quicando invencível
    quicar: function() {
        this.invencivel = true;
        this.velocidade = 5;
        this.velocidadeY = 5;
    },

    // 🔫 Ataque 3 — Dispara tiros para baixo
    atirarLaser: function() {
        var ngin = this;
        if (this.tiroInterval) clearInterval(this.tiroInterval);

        this.tiroInterval = setInterval(function() {
            if (ngin.estado !== 'ataque3') return;

            var tiro = new Tiro(ngin.context, ngin);
            tiro.y = ngin.y + ngin.imagem.height;
            tiro.x = ngin.x + ngin.imagem.width / 2 - tiro.largura / 2;
            tiro.velocidade = -400; // vai pra baixo
            tiro.cor = 'cyan';

            ngin.animacao.novoSprite(tiro);
            ngin.colisor.novoSprite(tiro);
        }, 400);

        setTimeout(function() {
            clearInterval(ngin.tiroInterval);
        }, this.duracaoAtaque);
    },

    // 💢 Colisão com tiro da nave
    colidiuCom: function(outro) {
        if (outro instanceof Tiro) {
            if (this.invencivel) return; // Ignora dano durante invencibilidade

            DANONGIN.currentTime = 0.0;
            DANONGIN.play();
            this.vida--;
            this.animacao.excluirSprite(outro);
            this.colisor.excluirSprite(outro);

            if (this.vida <= 0) {
                var nginho = new Nginho(this.context, imgNginho, ngin);
                this.animacao.excluirSprite(this);
                this.colisor.excluirSprite(this);
                this.animacao.novoSprite(nginho);
                var explosaoN = new ExplosaoNgin(this.context,
                    imgBoomNgin, ngin);
                this.animacao.novoSprite(explosaoN);
            }
        }
    }
};
