package exercicio3;

public class Mago extends Personagem{

    private int mana;

    public Mago(String nome, int vida, int nivel, int mana) {
        super(nome, vida, nivel);
        this.mana = mana;
    }

    public int getMana() {
        return mana;
    }


    @Override
    public void atacar(Personagem alvo) {
        int danoBase = 8;
        alvo.receberDano(danoBase);
    }


    public void ataqueEspecial(Personagem alvo, int dano, int mana){

        if(this.mana>mana){
            alvo.receberDano(dano);
            this.mana -= mana;
        } else {
            System.out.println("Mana Insuficiente!");
        }

    }

    @Override
    public void receberDano(int dano){
        super.receberDano(dano);
    }
}
