package br.edu.ifsp.web2.bibliotecacontrol.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import br.edu.ifsp.web2.bibliotecacontrol.repository.projection.ReviewTypeStatistic;
import br.edu.ifsp.web2.bibliotecacontrol.repository.projection.ReviewRateStatistic;
import br.edu.ifsp.web2.bibliotecacontrol.domain.model.Book;
import br.edu.ifsp.web2.bibliotecacontrol.domain.model.Review;
import br.edu.ifsp.web2.bibliotecacontrol.domain.model.User;

public interface ReviewRepository extends JpaRepository<Review, Long>{
	public List<Review> findByUser(User user);
	public List<Review> findByBook(Book book);
	
	@Query("select new br.edu.ifsp.web2.bibliotecacontrol.repository.projection.ReviewTypeStatistic("
			+ "a.book.category, count(a)) "
			+ "from Review a "
			+ "where a.user.email = :email "
			+ "group by a.book.category")
	public List<ReviewTypeStatistic> statisticsByCategory(@Param("email") String email);

	@Query("select new br.edu.ifsp.web2.bibliotecacontrol.repository.projection.ReviewRateStatistic("
			+ "a.rate, count(a)) "
			+ "from Review a "
			+ "where a.user.email = :email "
			+ "group by a.rate "
			+ "order by a.rate")
	public List<ReviewRateStatistic> statisticsByRate(@Param("email") String email);
}
