package workout;

import org.springframework.data.jpa.repository.JpaRepository;//どのファイルを参照するか指定している？

public interface SessionRepository extends JpaRepository<WorkoutSession, Long> {

}