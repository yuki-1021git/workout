package workout;//これはworkoutってプロジェクトのやつだよって宣言？

import org.springframework.web.bind.annotation.*;
import org.springframework.beans.factory.annotation.Autowired;
import java.util.List;

@RestController
@RequestMapping("/api/sessions")
public class SessionController {

  @Autowired
  private SessionRepository repository;
  
  //GET /api/sessions 一覧取得
  @GetMapping
  public List<WorkoutSession> getAll() {
    return repository.findAll();
  }

  //POST /api/sessions 新規作成
  @PostMapping
  public WorkoutSession create(@RequestBody WorkoutSession session) {
    return repository.save(session);
  }
}