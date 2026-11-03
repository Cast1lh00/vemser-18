package exercicio3;

import java.util.Random;

public class Arqueiro extends Personagem{

    private int critico;

    public Arqueiro(String nome, int vida, int nivel, int critico) {
        super(nome, vida, nivel);
        this.critico = critico;
    }

    public int getCritico() {
        return critico;
    }

    @Override
    public void receberDano(int dano){
        super.receberDano(dano);
    }

    
    public void atacar(Personagem alvo){
        int danoBase = 30;
        Random aleatorio = new Random();

        if(aleatorio.nextInt(100) < 25){
            alvo.receberDano(danoBase+critico);
        } else {
            alvo.receberDano(danoBase);
        }
    }

}
