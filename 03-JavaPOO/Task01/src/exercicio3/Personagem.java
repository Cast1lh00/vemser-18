package exercicio3;

public class Personagem {

    private String nome;
    private int vida;
    private int nivel;

    public Personagem(String nome, int vida, int nivel) {
        this.nome = nome;
        this.vida = vida;
        this.nivel = nivel;
    }

    public String getNome() {
        return nome;
    }

    public int getVida() {
        return vida;
    }

    public int getNivel() {
        return nivel;
    }

    public void setVida(int vida) {
        this.vida = vida;
    }

  public void receberDano(int dano) {
        if(dano > 0){
            vida = Math.max(0, vida - dano);
        }
  }


  public void atacar(Personagem alvo, int dano){
        alvo.receberDano(dano);
  }
}
