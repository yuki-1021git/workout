package workout;

import jakarta.persistence.*;

@Entity
@Table(name = "workout_sets")
public class WorkoutSet {
  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;

  private Long sessionId;
  private String exercise;
  private Double weight;
  private Integer reps;
  private Integer setNumber;

  public WorkoutSet() {}

  public Long getId() { return id;}
  public Long getSessionId() { return sessionId; }
  public void setSessionId(Long sessionId) { this.sessionId = sessionId; }
  public String getExercise() { return exercise; }
  public void setExercise(String exercise) { this.exercise = exercise; }
  public Double getWeight() { return weight; }
  public void setWeight(Double weight) { this.weight = weight; }
  public Integer getReps() { return reps; }
  public void setReps(Integer reps) { this.reps = reps; }
  public Integer getSetNumber() { return setNumber; }
  public void setSetNumber(Integer setNumber) { this.setNumber = setNumber; }
}