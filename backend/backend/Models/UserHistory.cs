using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Text.Json.Serialization;

namespace backend.Models
{
    public class UserHistory
    {
        [Key]
        [Column(TypeName = "varchar(50)")]
        public string? Id { get; set; }

        [Column(TypeName = "varchar(50)")]
        public string? SellerId { get; set; }

        [Column(TypeName = "varchar(50)")]
        public string? Theme { get; set; }

        [Column(TypeName = "varchar(50)")]
        public string? ProductName { get; set; }

        [Column(TypeName = "varbinary(max)")]
        [JsonIgnore]
        public byte[] Photo { get; set; } = Array.Empty<byte>();

        public string? Photo64 { get; set; }

        // This is the foreign key to the User table
        [Column(TypeName = "varchar(50)")]
        public string? UserId { get; set; }

        // Navigation property for EF Core
        [ForeignKey("Id")]
        public User? User { get; set; }
    }
}
