package workout;

import org.springframework.web.bind.annotation.*;
import org.springframework.beans.factory.annotation.Autowired;
import java.util.List;
import java.util.Map;
import java.util.LinkedHashMap;
import java.util.ArrayList;

@RestController
@RequestMapping("/api/history")
public class HistoryController {
  
  @Autowired
  private SetRepository setRepository;

  @Autowired
  private SessionRepository sessionRepository;

  //GET /api/history?exercise=ベンチプレス
  @GetMapping
  public List<Map<String, Object>> getHistory(
    @RequestParam String exercise) {

      // 全セッション取得
      List<WorkoutSession> sessions = sessionRepository.findAll();
      List<Map<String, Object>> result = new ArrayList<>();

      for (WorkoutSession session : sessions) {

        // セッションのセットを取得
        List<WorkoutSet> sets = setRepository
        .findBySessionId(session.getId());

        //指定した種目だけ絞り込み
        double maxWeight = sets.stream()
        .filter(s -> exercise.equals(s.getExercise()))
        .mapToDouble(WorkoutSet::getWeight)
        .max()
        .orElse(0);

        if (maxWeight == 0) continue;

        //結果に追加
        Map<String, Object> row = new LinkedHashMap<>();
        row.put("date", session.getDate());
        row.put("exercise", exercise);
        row.put("max_weight", maxWeight);
        result.add(row);
      }

      return result;
    }
}

