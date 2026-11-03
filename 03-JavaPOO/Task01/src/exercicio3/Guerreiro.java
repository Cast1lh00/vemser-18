package exercicio3;

public class Guerreiro extends Personagem{

    private int armadura;


    public Guerreiro(String nome, int vida, int nivel, int armadura) {
        super(nome, vida, nivel);
        this.armadura = armadura;
    }

    public int getArmadura() {
        return armadura;
    }

    @Override
    public void receberDano(int dano){
       int danoFinal = Math.max(0, dano - armadura);
       super.receberDano(danoFinal);
    }

    @Override
    public void atacar(Personagem alvo){
        int danoBase = 25;
        alvo.receberDano(danoBase);
    }



}
