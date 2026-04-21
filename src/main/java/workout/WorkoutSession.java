package workout;

import jakarta.persistence.*;
import java.time.LocalDate;

@Entity
@Table(name = "workout_sessions")
public class WorkoutSession {

  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;

  private LocalDate date;

  private String bodyParts;

  // コンストラクタ
  public WorkoutSession() {}

    //ゲッター・セッター
    public Long getId() { return id; }
    public LocalDate getDate() { return date; }
    public void setDate(LocalDate date) { this.date = date; }
    public String getBodyParts() { return bodyParts; }
    public void setBodyParts(String bodyParts) {this.bodyParts = bodyParts; }
 
}