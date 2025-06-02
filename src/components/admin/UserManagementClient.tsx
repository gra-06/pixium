
'use client';

import { useState, useEffect } from 'react';
import type { User } from '@/types';
import { mockUsers } from '@/lib/placeholder-data'; // Using mock data for now
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Eye, Search, MoreHorizontal, Trash2, Loader2, ShieldAlert, UserCog, UserX } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import Link from 'next/link';
import { format } from 'date-fns';
import { tr } from 'date-fns/locale';
import { useToast } from '@/hooks/use-toast';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";


// Mock function to simulate fetching users
const fetchUsers = async (): Promise<User[]> => {
  return new Promise(resolve => setTimeout(() => resolve(mockUsers), 500));
};

export default function UserManagementClient() {
  const [users, setUsers] = useState<User[]>([]);
  const [filteredUsers, setFilteredUsers] = useState<User[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();
  const [selectedUserForAction, setSelectedUserForAction] = useState<User | null>(null);
  const [isConfirmBanOpen, setIsConfirmBanOpen] = useState(false);
  const [isConfirmRoleChangeOpen, setIsConfirmRoleChangeOpen] = useState(false);
  const [targetRole, setTargetRole] = useState<'user' | 'moderator' | 'admin' | ''>('');


  useEffect(() => {
    const loadUsers = async () => {
      setIsLoading(true);
      const fetchedUsers = await fetchUsers();
      setUsers(fetchedUsers);
      setFilteredUsers(fetchedUsers);
      setIsLoading(false);
    };
    loadUsers();
  }, []);

  useEffect(() => {
    const lowerSearchTerm = searchTerm.toLowerCase();
    const results = users.filter(user =>
      user.username.toLowerCase().includes(lowerSearchTerm) ||
      (user.email || '').toLowerCase().includes(lowerSearchTerm) ||
      user.id.toLowerCase().includes(lowerSearchTerm) ||
      user.role.toLowerCase().includes(lowerSearchTerm)
    );
    setFilteredUsers(results);
  }, [searchTerm, users]);

  const handleRoleChange = (user: User, newRole: 'user' | 'moderator' | 'admin') => {
    if (user.role === newRole) {
        toast({
            title: "Rol Değişikliği Gerekli Değil",
            description: `${user.username} zaten ${newRole} rolünde.`,
            variant: "default",
        });
        return;
    }
    setSelectedUserForAction(user);
    setTargetRole(newRole);
    setIsConfirmRoleChangeOpen(true);
  };
  
  const confirmRoleChange = () => {
    if (!selectedUserForAction || !targetRole) return;
    
    setUsers(prevUsers => prevUsers.map(u => u.id === selectedUserForAction.id ? { ...u, role: targetRole } : u));
    toast({
      title: "Rol Değiştirildi (Mock)",
      description: `${selectedUserForAction.username} kullanıcısının rolü ${targetRole === 'user' ? 'Kullanıcı' : targetRole === 'moderator' ? 'Moderatör' : 'Admin'} olarak güncellendi.`,
    });
    setIsConfirmRoleChangeOpen(false);
    setSelectedUserForAction(null);
    setTargetRole('');
  };


  const handleBanUser = (user: User) => {
    setSelectedUserForAction(user);
    setIsConfirmBanOpen(true);
  };

  const confirmBanUser = () => {
    if (!selectedUserForAction) return;
    // In a real app, you'd make an API call and likely update a user's 'isBanned' status
    // For this mock, we'll just show a toast and potentially filter the user out or mark them visually
    console.log(`Mock: Banning user ${selectedUserForAction.username} (ID: ${selectedUserForAction.id})`);
    toast({
      title: "Kullanıcı Yasaklandı (Mock)",
      description: `${selectedUserForAction.username} kullanıcısı yasaklandı. (Bu eylem prototipte kalıcı değildir)`,
      variant: "destructive",
    });
    setIsConfirmBanOpen(false);
    setSelectedUserForAction(null);
  };
  
  const handleDeleteUser = (user: User) => {
    // Placeholder for delete confirmation and action
     toast({
      title: "Kullanıcı Silme (Mock)",
      description: `${user.username} kullanıcısını silme işlemi prototipte aktif değildir.`,
      variant: "destructive",
    });
  }


  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-[200px]">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <p className="ml-2 text-muted-foreground">Kullanıcılar yükleniyor...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <div className="relative flex-grow">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Kullanıcı ara (ID, kullanıcı adı, e-posta, rol)..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 pr-4 py-2 w-full"
          />
        </div>
        {/* Add more filters or 'Add User' button here if needed */}
      </div>

      <div className="rounded-lg border overflow-hidden">
        <Table>
          <TableHeader className="bg-muted/50">
            <TableRow>
              <TableHead className="w-[80px]">Avatar</TableHead>
              <TableHead>Kullanıcı Adı</TableHead>
              <TableHead className="hidden md:table-cell">E-posta</TableHead>
              <TableHead>Rol</TableHead>
              <TableHead className="hidden sm:table-cell">Puan</TableHead>
              <TableHead className="hidden lg:table-cell">Katılım Tarihi</TableHead>
              <TableHead className="text-right w-[100px]">Eylemler</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredUsers.length > 0 ? (
              filteredUsers.map((user) => (
                <TableRow key={user.id} className="hover:bg-muted/20">
                  <TableCell>
                    <Avatar className="h-10 w-10">
                      <AvatarImage src={user.avatarUrl || `https://placehold.co/40x40.png`} alt={user.username} data-ai-hint={user.dataAiHint || "user avatar"}/>
                      <AvatarFallback>{user.username.substring(0, 2).toUpperCase()}</AvatarFallback>
                    </Avatar>
                  </TableCell>
                  <TableCell>
                    <Link href={`/profile/${user.id}`} className="font-medium text-primary hover:underline">
                      {user.username}
                    </Link>
                    <div className="text-xs text-muted-foreground">ID: {user.id}</div>
                  </TableCell>
                  <TableCell className="hidden md:table-cell text-sm text-muted-foreground">{user.email || 'N/A'}</TableCell>
                  <TableCell>
                    <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${
                      user.role === 'admin' ? 'bg-destructive/20 text-destructive' :
                      user.role === 'moderator' ? 'bg-yellow-400/20 text-yellow-600' :
                      'bg-green-400/20 text-green-700'
                    }`}>
                      {user.role === 'admin' ? 'Admin' : user.role === 'moderator' ? 'Moderatör' : 'Kullanıcı'}
                    </span>
                  </TableCell>
                  <TableCell className="hidden sm:table-cell text-sm text-muted-foreground">{user.points}</TableCell>
                  <TableCell className="hidden lg:table-cell text-sm text-muted-foreground">
                    {format(new Date(user.createdAt), 'dd MMMM yyyy', { locale: tr })}
                  </TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <MoreHorizontal className="h-4 w-4" />
                          <span className="sr-only">Eylemler</span>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="bg-card border-border shadow-lg">
                        <DropdownMenuLabel>Eylemler</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem asChild>
                          <Link href={`/profile/${user.id}`} className="flex items-center cursor-pointer">
                            <Eye className="mr-2 h-4 w-4" /> Profili Görüntüle
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuLabel className="text-xs text-muted-foreground px-2 pt-2">Rol Ata</DropdownMenuLabel>
                        <DropdownMenuItem onClick={() => handleRoleChange(user, 'user')} className="cursor-pointer" disabled={user.role === 'user'}>
                           <UserCog className="mr-2 h-4 w-4" /> Kullanıcı Yap
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleRoleChange(user, 'moderator')} className="cursor-pointer" disabled={user.role === 'moderator'}>
                           <UserCog className="mr-2 h-4 w-4" /> Moderatör Yap
                        </DropdownMenuItem>
                         <DropdownMenuItem onClick={() => handleRoleChange(user, 'admin')} className="cursor-pointer" disabled={user.role === 'admin'}>
                           <UserCog className="mr-2 h-4 w-4" /> Admin Yap
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem onClick={() => handleBanUser(user)} className="text-destructive focus:text-destructive-foreground focus:bg-destructive cursor-pointer">
                          <UserX className="mr-2 h-4 w-4" /> Kullanıcıyı Yasakla
                        </DropdownMenuItem>
                         <DropdownMenuItem onClick={() => handleDeleteUser(user)} className="text-destructive focus:text-destructive-foreground focus:bg-destructive cursor-pointer">
                          <Trash2 className="mr-2 h-4 w-4" /> Kullanıcıyı Sil (Kalıcı)
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={7} className="h-24 text-center text-muted-foreground">
                  Arama kriterlerinize uygun kullanıcı bulunamadı.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      {/* Ban Confirmation Dialog */}
      <AlertDialog open={isConfirmBanOpen} onOpenChange={setIsConfirmBanOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="flex items-center">
              <ShieldAlert className="mr-2 h-6 w-6 text-destructive"/>Kullanıcı Yasaklama Onayı
            </AlertDialogTitle>
            <AlertDialogDescription>
              <span className="font-semibold text-foreground">{selectedUserForAction?.username}</span> adlı kullanıcıyı gerçekten yasaklamak istiyor musunuz? Bu işlem geri alınabilir ancak kullanıcı platforma erişimini kaybedecektir. (Bu eylem prototipte kalıcı değildir.)
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => setSelectedUserForAction(null)}>İptal</AlertDialogCancel>
            <AlertDialogAction onClick={confirmBanUser} className="bg-destructive hover:bg-destructive/90">
              Evet, Yasakla
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

       {/* Role Change Confirmation Dialog */}
      <AlertDialog open={isConfirmRoleChangeOpen} onOpenChange={setIsConfirmRoleChangeOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="flex items-center">
              <UserCog className="mr-2 h-6 w-6 text-primary"/>Rol Değişikliği Onayı
            </AlertDialogTitle>
            <AlertDialogDescription>
              <span className="font-semibold text-foreground">{selectedUserForAction?.username}</span> adlı kullanıcının rolünü <span className="font-semibold text-accent">{targetRole === 'user' ? 'Kullanıcı' : targetRole === 'moderator' ? 'Moderatör' : targetRole === 'admin' ? 'Admin' : ''}</span> olarak değiştirmek istediğinizden emin misiniz?
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => {setSelectedUserForAction(null); setTargetRole('');}}>İptal</AlertDialogCancel>
            <AlertDialogAction onClick={confirmRoleChange} className="bg-primary hover:bg-primary/90">
              Evet, Değiştir
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

    