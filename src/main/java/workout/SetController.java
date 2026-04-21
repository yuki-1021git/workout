package workout;

import org.springframework.web.bind.annotation.*;
import org.springframework.beans.factory.annotation.Autowired;
import java.util.List;

@RestController
@RequestMapping("/api/sets")
public class SetController {

  @Autowired
  private SetRepository repository;

  //GET /api/sets?sessionId=1 セッションのセット一覧
  @GetMapping
  public List<WorkoutSet> getBySession(@RequestParam Long sessionId) {
    return repository.findBySessionId(sessionId);
  }

  @PostMapping
  public WorkoutSet create(@RequestBody WorkoutSet set) {
    return repository.save(set);
  }
}